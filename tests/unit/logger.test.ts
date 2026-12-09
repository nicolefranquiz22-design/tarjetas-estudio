import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadConfig } from '../../src/shared/config.ts';
import { isDebugEnabled, logger } from '../../src/shared/logger.ts';

const originalEnv = { ...process.env };

afterEach(() => {
  process.env = { ...originalEnv };
  vi.restoreAllMocks();
});

describe('Environment config and DEBUG mode (H2.2)', () => {
  it('enables debug logs only when NODE_ENV !== production and DEBUG=true', () => {
    expect(isDebugEnabled({ NODE_ENV: 'development', DEBUG: 'true' })).toBe(true);
    expect(isDebugEnabled({ NODE_ENV: 'development', DEBUG: 'false' })).toBe(false);
    expect(isDebugEnabled({ NODE_ENV: 'production', DEBUG: 'true' })).toBe(false);
  });

  it('suppresses logger.debug in production even if DEBUG=true', () => {
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});

    process.env.NODE_ENV = 'production';
    process.env.DEBUG = 'true';
    logger.debug('hidden message');
    expect(spy).not.toHaveBeenCalled();

    process.env.NODE_ENV = 'development';
    logger.debug('visible message');
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0]?.[0]).toContain('DEBUG visible message');
  });

  it('disables config.debug in production', () => {
    process.env.DATABASE_URL = 'postgres://app:app@localhost:5433/app';
    process.env.DEBUG = 'true';
    process.env.NODE_ENV = 'production';

    const prod = loadConfig();
    expect(prod.isProduction).toBe(true);
    expect(prod.debug).toBe(false);

    process.env.NODE_ENV = 'development';
    const dev = loadConfig();
    expect(dev.isProduction).toBe(false);
    expect(dev.debug).toBe(true);
  });
});
