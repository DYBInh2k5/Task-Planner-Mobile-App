process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key';

const { app } = require('../src/index');
const { sequelize } = require('../src/config/database');

let server;
let baseUrl;

async function request(path, { method = 'GET', token, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

beforeAll(async () => {
  await sequelize.sync({ force: true });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

afterAll(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await sequelize.close();
});

describe('Task Planner Backend API', () => {
  let token;
  let userId;
  let taskId;
  let planId;
  let sessionId;

  test('GET /health returns OK', async () => {
    const res = await request('/health');
    expect(res.status).toBe(200);
    expect(res.data.status).toBe('OK');
  });

  test('POST /api/auth/register creates user with numeric id and valid JWT', async () => {
    const res = await request('/api/auth/register', {
      method: 'POST',
      body: {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      },
    });

    expect(res.status).toBe(201);
    expect(res.data.token).toBeTruthy();
    expect(typeof res.data.user.id).toBe('number');
    expect(res.data.user.email).toBe('test@example.com');

    token = res.data.token;
    userId = res.data.user.id;
  });

  test('GET /api/auth/me returns authenticated user', async () => {
    const res = await request('/api/auth/me', { token });
    expect(res.status).toBe(200);
    expect(res.data.id).toBe(userId);
    expect(res.data.password).toBeUndefined();
  });

  test('PUT /api/auth/preferences updates user preferences', async () => {
    const res = await request('/api/auth/preferences', {
      method: 'PUT',
      token,
      body: {
        name: 'Updated User',
        preferences: { theme: 'dark', language: 'vi' },
      },
    });
    expect(res.status).toBe(200);
    expect(res.data.name).toBe('Updated User');
    expect(res.data.preferences.theme).toBe('dark');
  });

  test('POST /api/auth/login returns user.id and rejects wrong password', async () => {
    const bad = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'test@example.com', password: 'wrong' },
    });
    expect(bad.status).toBe(400);

    const ok = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'test@example.com', password: 'password123' },
    });
    expect(ok.status).toBe(200);
    expect(ok.data.user.id).toBe(userId);
    expect(ok.data.token).toBeTruthy();
  });

  test('Tasks CRUD and stats workflow', async () => {
    const created = await request('/api/tasks', {
      method: 'POST',
      token,
      body: {
        title: 'Hoàn thành API test',
        priority: 'high',
        category: 'work',
        estimatedTime: 45,
      },
    });
    expect(created.status).toBe(201);
    expect(created.data.userId).toBe(userId);
    taskId = created.data.id;

    const list = await request('/api/tasks', { token });
    expect(list.status).toBe(200);
    expect(list.data.total).toBe(1);

    const updated = await request(`/api/tasks/${taskId}`, {
      method: 'PUT',
      token,
      body: { status: 'completed' },
    });
    expect(updated.status).toBe(200);
    expect(updated.data.status).toBe('completed');
    expect(updated.data.completedAt).toBeTruthy();

    const stats = await request('/api/tasks/stats', { token });
    expect(stats.status).toBe(200);
    expect(stats.data.completed).toBe(1);

    const search = await request('/api/tasks?q=API', { token });
    expect(search.status).toBe(200);
    expect(search.data.total).toBe(1);

    const dash = await request('/api/dashboard', { token });
    expect(dash.status).toBe(200);
    expect(dash.data.taskStats.completed).toBe(1);

    const deleted = await request(`/api/tasks/${taskId}`, {
      method: 'DELETE',
      token,
    });
    expect(deleted.status).toBe(200);
  });

  test('Study Plans and Sessions workflow', async () => {
    const created = await request('/api/study-plans', {
      method: 'POST',
      token,
      body: {
        title: 'Ôn tập React Native',
        subject: 'Mobile Dev',
        startDate: '2026-12-22T00:00:00.000Z',
        endDate: '2026-12-30T00:00:00.000Z',
        dailyGoal: 60,
      },
    });
    expect(created.status).toBe(201);
    planId = created.data.id;

    const session = await request(`/api/study-plans/${planId}/sessions`, {
      method: 'POST',
      token,
      body: { topic: 'Navigation & Zustand', duration: 45 },
    });
    expect(session.status).toBe(201);
    sessionId = session.data.id;

    const completed = await request(
      `/api/study-plans/${planId}/sessions/${sessionId}/complete`,
      {
        method: 'PUT',
        token,
        body: { notes: 'Done' },
      }
    );
    expect(completed.status).toBe(200);
    expect(completed.data.completed).toBe(true);

    const list = await request('/api/study-plans', { token });
    expect(list.status).toBe(200);
    expect(list.data.studyPlans[0].progress.completedSessions).toBe(1);
    expect(list.data.studyPlans[0].progress.studiedMinutes).toBe(45);

    const detail = await request(`/api/study-plans/${planId}`, { token });
    expect(detail.status).toBe(200);
    expect(detail.data.id).toBe(planId);

    const delSession = await request(
      `/api/study-plans/${planId}/sessions/${sessionId}`,
      { method: 'DELETE', token }
    );
    expect(delSession.status).toBe(200);
    expect(delSession.data.progress.totalSessions).toBe(0);

    const deleted = await request(`/api/study-plans/${planId}`, {
      method: 'DELETE',
      token,
    });
    expect(deleted.status).toBe(200);
  });
});
