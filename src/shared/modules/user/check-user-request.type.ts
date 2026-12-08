import { Request } from 'express';
import { RequestBody, RequestParams } from '../../libs/rest/index.js';
import { AuthorizedUserDto } from './dto/authorized-user.dto.js';

export type CheckUserRequest = Request<RequestParams, RequestBody, AuthorizedUserDto>;
