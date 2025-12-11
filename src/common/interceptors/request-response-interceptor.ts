import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
    Logger,
  } from '@nestjs/common';
  import { Observable, tap } from 'rxjs';
  import { Request, Response } from 'express';
  
  @Injectable()
  export class RequestResponseInterceptor implements NestInterceptor {
    private readonly logger = new Logger(RequestResponseInterceptor.name);
  
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
      const http = context.switchToHttp();
      const request = http.getRequest<Request>();
      const response = http.getResponse<Response>();
  
      const { method, url, body } = request;
      const startTime = Date.now();
  
      this.logger.log(`Incoming request: ${method} ${url} body=${JSON.stringify(body)}`);
  
      return next.handle().pipe(
        tap((data) => {
          const duration = Date.now() - startTime;
          const status = response.statusCode;
          this.logger.log(
            `Response: ${method} ${url} status=${status} duration=${duration}ms`,
          );
        }),
      );
    }
  }
  