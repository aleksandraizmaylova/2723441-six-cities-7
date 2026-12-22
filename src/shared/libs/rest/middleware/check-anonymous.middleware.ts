import { StatusCodes } from 'http-status-codes';
import { NextFunction, Request, Response } from 'express';
import { Middleware } from './middleware.interface.js';
import { HttpError } from '../index.js';

export class CheckAnonymousMiddleware implements Middleware {
  public async execute({ tokenPayload }: Request, _res: Response, next: NextFunction): Promise<void> {
    if (tokenPayload) {
      throw new HttpError(
        StatusCodes.FORBIDDEN,
        'Already authorized',
        'CheckAnonymousMiddleware'
      );
    }

    return next();
  }
}
