import React, { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend
} from 'recharts';
import {
  CheckCircle,
  Clock,
  AlertTriangle,
  FolderOpen,
  Calendar,
  Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { tasks, loading } = useTasks();
  const { user } = useAuth();
  const navigate = useNavigate();

  // 1. Calculate Analytics Metrics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'Completed').length;
    const pending = tasks.filter((t) => t.status === 'Pending').length;
    const inProgress = tasks.filter((t) => t.status === 'In Progress').length;

    // Overdue: Due date is in past (ignoring time) and status is not Completed
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const overdue = tasks.filter((t) => {
      if (t.status === 'Completed') return false;
      const due = new Date(t.dueDate);
      due.setHours(0, 0, 0, 0);
      return due < today;
    }).length;

    return { total, completed, pending, inProgress, overdue };
  }, [tasks]);

  // 2. Prepare Data for Priority distribution (Pie Chart)
  const priorityData = useMemo(() => {
    const counts = { High: 0, Medium: 0, Low: 0 };
    tasks.forEach((t) => {
      if (counts[t.priority] !== undefined) {
        counts[t.priority]++;
      }
    });

    return [
      { name: 'High', value: counts.High, color: '#EF4444' }, // Red
      { name: 'Medium', value: counts.Medium, color: '#F59E0B' }, // Amber
      { name: 'Low', value: counts.Low, color: '#10B981' }, // Emerald
    ].filter((item) => item.value > 0);
  }, [tasks]);

  // 3. Prepare Data for Category distribution (Bar Chart)
  const categoryData = useMemo(() => {
    const categories = {};
    tasks.forEach((t) => {
      const cat = t.category || 'General';
      categories[cat] = (categories[cat] || 0) + 1;
    });

    return Object.keys(categories).map((cat) => ({
      name: cat,
      count: categories[cat],
    }));
  }, [tasks]);

  // 4. Prepare Weekly Progress Data (Area Chart)
  // Last 7 days task state completion status
  const weeklyProgressData = useMemo(() => {
    const days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const label = date.toLocaleDateString('en-US', { weekday: 'short' });

      // Find tasks completed on this day or before, etc.
      // For a simplified representation: count tasks created vs tasks completed on/by this day
      let createdCount = 0;
      let completedCount = 0;

      tasks.forEach((t) => {
        if (new Date(t.createdAt) <= date) {
          createdCount++;
        }
        if (t.status === 'Completed' && new Date(t.updatedAt) <= date) {
          completedCount++;
        }
      });

      days.push({
        day: label,
        Created: createdCount,
        Completed: completedCount,
      });
    }
    return days;
  }, [tasks]);

  // 5. Get recent tasks (latest 3)
  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);
  }, [tasks]);

  if (loading && tasks.length === 0) {
    return (
      <div className="space-y-6">
        {/* Skeleton grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 rounded-2xl shimmer-skeleton"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-2 h-96 rounded-2xl shimmer-skeleton"></div>
          <div className="h-96 rounded-2xl shimmer-skeleton"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Greeting Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Welcome, {user?.name || 'Workspace User'}!</h2>
          <p className="text-muted text-sm mt-1">Here is a quick overview of your workspace progress.</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/tasks')}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent-hover font-semibold text-sm text-foreground flex items-center space-x-1.5 shadow-md shadow-primary/10 transition cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Manage Tasks</span>
        </button>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Card 1: Total Tasks */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-border relative overflow-hidden group hover:border-primary/20 transition duration-300">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-muted uppercase">Total Tasks</span>
            <h3 className="text-3xl font-extrabold text-foreground">{stats.total}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
            <FolderOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Completed Tasks */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-border relative overflow-hidden group hover:border-emerald-500/20 transition duration-300">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-muted uppercase">Completed</span>
            <h3 className="text-3xl font-extrabold text-emerald-400">{stats.completed}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Pending Tasks */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-border relative overflow-hidden group hover:border-amber-500/20 transition duration-300">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-muted uppercase">Pending</span>
            <h3 className="text-3xl font-extrabold text-amber-400">{stats.pending + stats.inProgress}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Overdue Tasks */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-border relative overflow-hidden group hover:border-rose-500/20 transition duration-300">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-muted uppercase">Overdue</span>
            <h3 className="text-3xl font-extrabold text-rose-500">{stats.overdue}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Progress Chart */}
        <div className="glass-panel p-5 md:p-6 rounded-2xl border-border lg:col-span-2 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="font-bold text-sm text-foreground">Weekly Progress Chart</h4>
            <p className="text-[11px] text-muted mt-0.5">Performance tracking comparison (last 7 days)</p>
          </div>
          <div className="h-72 w-full">
            {stats.total > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyProgressData}>
                  <defs>
                    <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#475569" fontSize={11} tickLine={false} />
                  <YAxis stroke="#475569" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                  <Area
                    type="monotone"
                    dataKey="Created"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorCreated)"
                  />
                  <Area
                    type="monotone"
                    dataKey="Completed"
                    stroke="#06B6D4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorCompleted)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-subtle">
                No progress logging data available
              </div>
            )}
          </div>
        </div>

        {/* Priority Breakdown (Pie Chart) */}
        <div className="glass-panel p-5 md:p-6 rounded-2xl border-border flex flex-col justify-between space-y-4">
          <div>
            <h4 className="font-bold text-sm text-foreground">Priority Distribution</h4>
            <p className="text-[11px] text-muted mt-0.5">Task ratio segmented by priority tags</p>
          </div>
          <div className="h-56 relative flex items-center justify-center">
            {priorityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      color: 'var(--text-primary)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-subtle">
                No active tasks to distribute
              </div>
            )}
            {priorityData.length > 0 && (
              <div className="absolute text-center">
                <span className="text-2xl font-black text-foreground">{stats.total}</span>
                <span className="block text-[9px] uppercase tracking-wider text-subtle">Total</span>
              </div>
            )}
          </div>
          {/* Legend */}
          <div className="flex justify-center space-x-6 text-xs font-semibold text-muted pt-2 border-t border-border">
            {priorityData.map((p, idx) => (
              <div key={idx} className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }}></span>
                <span>{p.name} ({p.value})</span>
              </div>
            ))}
            {priorityData.length === 0 && (
              <span className="text-subtle text-xs">No priority data</span>
            )}
          </div>
        </div>
      </div>

      {/* Row 3: Category breakdown & Recent Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown (Bar Chart) */}
        <div className="glass-panel p-5 md:p-6 rounded-2xl border-border flex flex-col justify-between space-y-4">
          <div>
            <h4 className="font-bold text-sm text-foreground">Category Density</h4>
            <p className="text-[11px] text-muted mt-0.5">Tasks logged under active categories</p>
          </div>
          <div className="h-60 w-full">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData} margin={{ bottom: 15 }}>
                  <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366F1' : '#06B6D4'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-subtle">
                No categories registered
              </div>
            )}
          </div>
        </div>

        {/* Recent Tasks Panel */}
        <div className="glass-panel p-5 md:p-6 rounded-2xl border-border lg:col-span-2 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-bold text-sm text-foreground">Recent Task Updates</h4>
              <p className="text-[11px] text-muted mt-0.5">Latest additions to your board</p>
            </div>
            <button
              onClick={() => navigate('/dashboard/tasks')}
              className="text-[11px] font-semibold text-primary hover:text-primary-hover transition"
            >
              View All Tasks
            </button>
          </div>

          <div className="space-y-3 flex-1 justify-center flex flex-col">
            {recentTasks.length > 0 ? (
              recentTasks.map((t) => {
                const isOverdue = new Date(t.dueDate) < new Date() && t.status !== 'Completed';
                return (
                  <div
                    key={t._id}
                    className="p-3.5 rounded-xl bg-card-hover border-border flex items-center justify-between hover:bg-card-hover transition cursor-pointer"
                    onClick={() => navigate('/dashboard/tasks')}
                  >
                    <div className="flex items-center space-x-3 overflow-hidden pr-2">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          t.status === 'Completed'
                            ? 'bg-emerald-400'
                            : t.status === 'In Progress'
                            ? 'bg-sky-400'
                            : 'bg-amber-400'
                        }`}
                      ></span>
                      <div className="overflow-hidden">
                        <p className="text-xs font-semibold text-foreground truncate">{t.title}</p>
                        <span className="text-[10px] text-subtle">{t.category || 'General'}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 shrink-0">
                      <span
                        className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                          t.priority === 'High'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/10'
                            : t.priority === 'Medium'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                        }`}
                      >
                        {t.priority}
                      </span>
                      <div className="flex items-center space-x-1 text-[9px] text-muted">
                        <Calendar className="w-3.5 h-3.5 text-subtle" />
                        <span className={isOverdue ? 'text-rose-400 font-semibold' : ''}>
                          {new Date(t.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center text-xs text-subtle py-6">
                Your board is clear. Create a task to start monitoring analytics!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
