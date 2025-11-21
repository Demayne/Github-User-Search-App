// server/__tests__/api.test.js
const request = require('supertest');
// Import both app and the server instance
const { app, server } = require('../index');

// This block will run after all tests in this file are done
afterAll((done) => {
  // Close the server to allow Jest to exit gracefully
  if (server) {
    server.close(done);
  } else {
    done();
  }
});

describe('API Endpoints (compatibility)', () => {
  it('should get user details', async () => {
    const res = await request(app)
      .get('/api/users/octocat');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('login', 'octocat');
  });

  it('should search for users', async () => {
    const res = await request(app)
      .get('/api/search/users?q=octocat');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('items');
    expect(Array.isArray(res.body.items)).toBe(true);
  });

  it('should get user repos', async () => {
    const res = await request(app)
      .get('/api/users/octocat/repos');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should get repo details', async () => {
    const res = await request(app)
      .get('/api/repos/octocat/Spoon-Knife');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name');
  });

  it('should get repo commits', async () => {
    const res = await request(app)
      .get('/api/repos/octocat/Spoon-Knife/commits');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should handle errors for non-existent user', async () => {
    const res = await request(app)
      .get('/api/users/thisuserdoesnotexist123456789xyz');
    expect([404, 500]).toContain(res.statusCode);
    expect(res.body).toHaveProperty('message');
  });
});

describe('GitHub Explorer API', () => {
  afterAll((done) => {
    if (server) {
      server.close(done);
    } else {
      done();
    }
  });

  describe('Health Check', () => {
    it('should return 200 and status OK', async () => {
      const response = await request(app).get('/api/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
    });
  });

  describe('User Endpoints', () => {
    it('should fetch a valid GitHub user', async () => {
      const response = await request(app).get('/api/users/octocat');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('login', 'octocat');
      expect(response.body).toHaveProperty('avatar_url');
      expect(response.body).toHaveProperty('public_repos');
    });

    it('should return 400 for invalid username format', async () => {
      const response = await request(app).get('/api/users/invalid@user!');
      expect(response.status).toBe(400);
      expect(response.body.error).toBe(true);
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app).get('/api/users/thisuserdoesnotexist123456789xyz');
      expect(response.status).toBe(404);
      expect(response.body.error).toBe(true);
    });
  });

  describe('Repository Endpoints', () => {
    it('should fetch user repositories', async () => {
      const response = await request(app).get('/api/users/octocat/repos');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      if (response.body.length > 0) {
        expect(response.body[0]).toHaveProperty('name');
        expect(response.body[0]).toHaveProperty('stargazers_count');
      }
    });

    it('should support pagination for repos', async () => {
      const response = await request(app).get('/api/users/octocat/repos?per_page=5&page=1');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeLessThanOrEqual(5);
    });

    it('should fetch repository details', async () => {
      const response = await request(app).get('/api/repos/octocat/Hello-World');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('name', 'Hello-World');
      expect(response.body).toHaveProperty('owner');
    });

    it('should fetch repository commits', async () => {
      const response = await request(app).get('/api/repos/octocat/Hello-World/commits');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      if (response.body.length > 0) {
        expect(response.body[0]).toHaveProperty('sha');
        expect(response.body[0]).toHaveProperty('commit');
      }
    });

    it('should return 400 for invalid repo name', async () => {
      const response = await request(app).get('/api/repos/octocat/invalid@repo!');
      expect(response.status).toBe(400);
      expect(response.body.error).toBe(true);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for unknown endpoint', async () => {
      const response = await request(app).get('/api/unknown');
      expect(response.status).toBe(404);
      expect(response.body.error).toBe(true);
      expect(response.body).toHaveProperty('availableEndpoints');
    });
  });
});
