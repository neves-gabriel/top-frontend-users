import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { api } from './api';

describe('api', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should have correct baseURL', () => {
    expect(api.defaults.baseURL).toBeDefined();
  });

  it('should have correct headers', () => {
    expect(api.defaults.headers['Content-Type']).toBe('application/json');
  });

  it('should add Authorization header when token exists', async () => {
    const token = 'test-token-123';
    localStorage.setItem('token', token);

    const mockAdapter = vi.fn((config) => config);
    api.interceptors.request.use(mockAdapter);

    const config = await api.interceptors.request.handlers[0].fulfilled({
      headers: {},
    });

    expect(config.headers.Authorization).toBe(`Bearer ${token}`);
  });

  it('should not add Authorization header when token does not exist', async () => {
    const mockAdapter = vi.fn((config) => config);
    api.interceptors.request.use(mockAdapter);

    const config = await api.interceptors.request.handlers[0].fulfilled({
      headers: {},
    });

    expect(config.headers.Authorization).toBeUndefined();
  });
});
