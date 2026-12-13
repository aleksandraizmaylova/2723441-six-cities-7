import { Middleware } from './middleware.interface.js';
import { NextFunction, Request, Response } from 'express';
import { HttpError } from '../index.js';
import { StatusCodes } from 'http-status-codes';

export class CheckAuthorMiddleware implements Middleware {
  constructor(
    private readonly service: {checkAuthor: (documentId: string, authorId: string) => Promise<boolean>},
    private readonly entityName: string,
    private readonly paramName: string,
  ) {}

  public async execute({ params, tokenPayload }: Request<{ [key: string]: string }>, _res: Response, next: NextFunction): Promise<void> {
    const documentId = params[this.paramName];
    const authorId = tokenPayload.id;
    if (!await this.service.checkAuthor(documentId, authorId)) {
      throw new HttpError(
        StatusCodes.FORBIDDEN,
        `${tokenPayload.name} is not an author of ${this.entityName} with ${documentId}.`,
        'CheckAuthorMiddleware'
      );
    }

    next();
  }
}
