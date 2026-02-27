import { Request } from 'express';

export class RequestUtil {
  static getAcceptLanguage(request: Request): string {
    return request.headers['accept-language'] || 'ar';
  }

  static getRequestId(request: Request): string {
    return request.headers['x-request-id'] as string;
  }

  static getAuthorizationToken(request: Request): string {
    return request.headers.authorization || '';
  }

  static getQueryParams(request: Request): Record<string, unknown> {
    return request.query;
  }

  static getIp(request: Request): string {
    return request.ip || '';
  }
}
