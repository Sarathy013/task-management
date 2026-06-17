# Task TODO
- [x] Fix backend startup crash caused by `EADDRINUSE` on port 5000.
- [x] Implement safe server startup: avoid double-listen and retry/choose free port.
- [x] Add clear logging showing effective port and conflicts.
- [x] Stop any process currently bound to port 5000 (PID 20220) during testing.
- [x] Run backend dev server and verify it starts successfully.

