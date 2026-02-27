// uses Independent of framework pattern - Hiding details and expose simple interface for logging +
// allow changing the underlying logging mechanism in the future without affecting the rest of the application
export class AppLogger {
  static log(message: string, context?: string) {
    const timestamp = new Date().toISOString();
    const contextInfo = context ? `[${context}]` : '';
    console.log(`${timestamp} ${contextInfo} ${message}`);
  }

  static error(message: string, trace?: string, context?: string) {
    const timestamp = new Date().toISOString();
    const contextInfo = context ? `[${context}]` : '';
    console.error(`${timestamp} ${contextInfo} ${message}`);
    if (trace) {
      console.error(trace);
    }
  }

  static warn(message: string, context?: string) {
    const timestamp = new Date().toISOString();
    const contextInfo = context ? `[${context}]` : '';
    console.warn(`${timestamp} ${contextInfo} ${message}`);
  }

  static debug(message: string, context?: string) {
    const timestamp = new Date().toISOString();
    const contextInfo = context ? `[${context}]` : '';
    console.debug(`${timestamp} ${contextInfo} ${message}`);
  }

  static verbose(message: string, context?: string) {
    const timestamp = new Date().toISOString();
    const contextInfo = context ? `[${context}]` : '';
    console.log(`${timestamp} ${contextInfo} ${message}`);
  }
}
