import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Middleware } from './middleware.interface.js';
import { HttpError } from '../index.js';
import { isCity } from '../../../types/index.js';

export class ValidateCityMiddleware implements Middleware {
  public execute({ params }: Request<{[key: string] : string}>, _res: Response, next: NextFunction): void {
    const city = params.city;
    try {
      isCity(city);
    } catch (error) {
      throw new HttpError(
        StatusCodes.BAD_REQUEST,
        `${city} is invalid City`,
        'ValidateCityMiddleware'
      );
    }

    return next();
  }
}
