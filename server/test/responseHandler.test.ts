import { describe, expect, it, vi } from 'vitest';
import type { Response } from 'express';
import { sendError, sendSuccess } from '../src/utils/responseHandler';

function mockResponse() {
  const res = {
    status: vi.fn(),
    json: vi.fn(),
  };
  res.status.mockReturnValue(res);
  res.json.mockReturnValue(res);
  return res as unknown as Response & typeof res;
}

describe('responseHandler', () => {
  it('wraps data in the success envelope with 200 by default', () => {
    const res = mockResponse();
    sendSuccess(res, { id: 1 });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: { id: 1 }, error: null });
  });

  it('accepts a custom status code', () => {
    const res = mockResponse();
    sendSuccess(res, [], 201);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  it('wraps errors in the error envelope with 400 by default', () => {
    const res = mockResponse();
    sendError(res, 'Invalid amount');
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ success: false, data: null, error: 'Invalid amount' });
  });
});
