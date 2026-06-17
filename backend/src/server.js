import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { MongoMemoryServer } from 'mongodb-memory-server';

// Routes
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);

// Configure CORS
const defaultClientOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:6000',
  'http://127.0.0.1:6000',
];

const configuredClientOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = [...new Set([...defaultClientOrigins, ...configuredClientOrigins])];

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
app.use(cors(corsOptions));

// Set security headers
app.use(helmet());

// Parse JSON request bodies
app.use(express.json());

// Set up routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Task Management API. Server is running.' });
});

// Setup Socket.io
const io = new Server(server, {
  cors: corsOptions,
});

// Store io in express app context to access it in controllers
app.set('io', io);

// Handle Socket.io connections
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // User joins a room unique to their userId
  socket.on('join_room', (userId) => {
    if (userId) {
      socket.join(userId.toString());
      console.log(`Socket ${socket.id} joined room for user: ${userId}`);
    }
  });

  // User leaves their room
  socket.on('leave_room', (userId) => {
    if (userId) {
      socket.leave(userId.toString());
      console.log(`Socket ${socket.id} left room for user: ${userId}`);
    }
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

function getEffectivePort(preferredPort) {
  const p = Number(preferredPort);
  return Number.isFinite(p) && p > 0 ? p : 5000;
}

async function startServer() {
  try {
    let mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      console.warn('⚠️ WARNING: No MONGODB_URI environment variable detected.');
      console.log('🔄 Spinning up an in-memory MongoDB server for local zero-configuration running...');

      const mongod = await MongoMemoryServer.create();
      mongoUri = mongod.getUri();

      console.log(`✅ In-memory MongoDB running at: ${mongoUri}`);
    }

    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    const preferredPort = getEffectivePort(process.env.PORT || 5000);
    const allowPortFallback = (process.env.PORT_FALLBACK || 'true').toLowerCase() === 'true';
    const maxFallbackTries = Number(process.env.PORT_FALLBACK_MAX_TRIES || 10);

    const attemptListen = (port) =>
      new Promise((resolve, reject) => {
        const onError = (err) => {
          server.off('listening', onListening);
          reject(err);
        };

        const onListening = () => {
          server.off('error', onError);
          resolve(port);
        };

        server.once('error', onError);
        server.once('listening', onListening);
        server.listen(port);
      });

    let portToUse = preferredPort;

    try {
      portToUse = await attemptListen(preferredPort);
    } catch (err) {
      if (allowPortFallback && err && err.code === 'EADDRINUSE') {
        console.warn(`⚠️ Port ${preferredPort} is already in use. Trying fallback ports...`);
        let lastErr = err;
        for (let i = 1; i <= maxFallbackTries; i++) {
          const candidate = preferredPort + i;
          try {
            portToUse = await attemptListen(candidate);
            lastErr = null;
            break;
          } catch (e) {
            lastErr = e;
          }
        }
        if (lastErr) throw lastErr;
      } else {
        throw err;
      }
    }

    console.log(`🚀 Server listening on port ${portToUse}`);
  } catch (error) {
    console.error('❌ Server startup error:', error);
    process.exit(1);
  }
}

startServer();
