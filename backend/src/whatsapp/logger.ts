const logLevels: Record<string, number> = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const colors: Record<string, string> = {
  error: "\x1b[31m",
  warn: "\x1b[33m",
  info: "\x1b[32m",
  http: "\x1b[36m",
  debug: "\x1b[35m",
};

const reset = "\x1b[0m";

export const logger = {
  log(level: string, ...args: any[]) {
    const currentLevel = process.env.LOG_LEVEL || "info";
    if (logLevels[level] > logLevels[currentLevel]) return;
    
    const now = new Date().toISOString();
    const color = colors[level] || reset;
    
    process.stdout.write(`${color}[${now}] ${level.toUpperCase()}${reset} `);
    console.log(...args);
  },
  error(...args: any[]) { this.log("error", ...args); },
  warn(...args: any[]) { this.log("warn", ...args); },
  info(...args: any[]) { this.log("info", ...args); },
  http(...args: any[]) { this.log("http", ...args); },
  debug(...args: any[]) { this.log("debug", ...args); },
};