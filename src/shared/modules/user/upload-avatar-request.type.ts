import { Request } from 'express';
import { RequestBody, RequestParams } from '../../libs/rest/index.js';
import { UploadAvatarDto } from './dto/upload-avatar.dto.js';

export type UploadAvatarRequest = Request<RequestParams, RequestBody, UploadAvatarDto>;
