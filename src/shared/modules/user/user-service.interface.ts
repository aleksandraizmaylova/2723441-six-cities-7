import { DocumentType } from '@typegoose/typegoose';
import { UserEntity } from './user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import {OfferEntity} from '../offer/index.js';

export interface UserService {
  create(dto: CreateUserDto, salt: string): Promise<DocumentType<UserEntity>>;
  findOrCreate(dto: CreateUserDto, salt: string): Promise<DocumentType<UserEntity>>;
  logout(email: string): Promise<void>;
  getFavourites(userId: string): Promise<DocumentType<OfferEntity>[]>;
  addFavourite(userId: string, offerId: string): Promise<DocumentType<UserEntity> | null>;
  deleteFavourite(userId: string, offerId: string): Promise<DocumentType<UserEntity> | null>;
  findByEmail(email: string): Promise<DocumentType<UserEntity> | null>;
  findById(id: string): Promise<DocumentType<UserEntity> | null>;
}
