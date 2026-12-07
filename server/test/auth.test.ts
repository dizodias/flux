import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

vi.mock('../src/models/User', () => ({
  default: {
    findById: vi.fn(() => ({ select: vi.fn().mockResolvedValue({ _id: 'user-1', name: 'Ana' }) })),
  },
}));

import generateToken from '../src/utils/generateToken';
import { protect } from '../src/middlewares/authMiddleware';

function mockResponse() {
  const res = { status: vi.fn(), json: vi.fn() };
  res.status.mockReturnValue(res);
  res.json.mockReturnValue(res);
  return res as unknown as Response & typeof res;
}

function requestWith(authorization?: string) {
  return { headers: authorization ? { authorization } : {} } as Request & { user?: unknown };
}

beforeEach(() => {
  process.env.JWT_SECRET = 'test-secret';
});

describe('generateToken', () => {
  it('signs the user id with a 30-day expiry', () => {
    const token = generateToken('user-1');
    const decoded = jwt.verify(token, 'test-secret') as jwt.JwtPayload;
    expect(decoded.id).toBe('user-1');
    expect(decoded.exp! - decoded.iat!).toBe(30 * 24 * 60 * 60);
  });
});

describe('protect middleware', () => {
  it('rejects requests without a bearer token', async () => {
    const res = mockResponse();
    const next = vi.fn() as NextFunction;
    await protect(requestWith(), res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('rejects tokens signed with another secret', async () => {
    const res = mockResponse();
    const next = vi.fn() as NextFunction;
    const forged = jwt.sign({ id: 'user-1' }, 'wrong-secret');
    await protect(requestWith(`Bearer ${forged}`), res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('loads the user and calls next for a valid token', async () => {
    const res = mockResponse();
    const next = vi.fn() as NextFunction;
    const req = requestWith(`Bearer ${generateToken('user-1')}`);
    await protect(req, res, next);
    expect(next).toHaveBeenCalledOnce();
    expect(req.user).toEqual({ _id: 'user-1', name: 'Ana' });
    expect(res.status).not.toHaveBeenCalled();
  });
});
