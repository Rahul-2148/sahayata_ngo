type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVELS: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const envLevel = (process.env.LOG_LEVEL || 'info') as LogLevel;
const CURRENT_LEVEL_NUM = LEVELS[envLevel] ?? 20;

function log(level: LogLevel, message: string, meta?: Record<string, any>) {
  if (LEVELS[level] < CURRENT_LEVEL_NUM) return;
  const payload = {
    timestamp: new Date().toISOString(),
    level,
    message,
    meta: meta || undefined,
    pid: process.pid,
  } as Record<string, any>;
  // Structured JSON output for production compatibility
  // eslint-disable-next-line no-console
  console.log(JSON.stringify(payload));
}

export const logger = {
  debug: (msg: string, meta?: Record<string, any>) => log('debug', msg, meta),
  info: (msg: string, meta?: Record<string, any>) => log('info', msg, meta),
  warn: (msg: string, meta?: Record<string, any>) => log('warn', msg, meta),
  error: (msg: string, meta?: Record<string, any>) => log('error', msg, meta),
};

export default logger;
