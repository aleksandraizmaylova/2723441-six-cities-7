import {CreateOfferDto} from './dto/create-offer.dto.js';
import {OfferEntity} from './offer.entity.js';
import {DocumentType} from '@typegoose/typegoose';
import {UpdateOfferDto} from './dto/update-offer.dto.js';
import {DocumentExists} from '../../types/index.js';
import {TokenPayload} from '../auth/index.js';

export interface OfferService extends DocumentExists {
  create(dto: CreateOfferDto): Promise<DocumentType<OfferEntity>>;
  updateById(id: string, dto: UpdateOfferDto): Promise<DocumentType<OfferEntity> | null>;
  deleteById(id: string, authorId: string): Promise<DocumentType<OfferEntity> | null>;
  find(tokenPayload: TokenPayload, count? : string): Promise<DocumentType<OfferEntity>[]>;
  findById(tokenPayload: TokenPayload, id: string): Promise<DocumentType<OfferEntity> | null>;
  findPremiumByCity(tokenPayload: TokenPayload, city: string): Promise<DocumentType<OfferEntity>[]>;
  incCommentCount(offerId: string): Promise<DocumentType<OfferEntity> | null>;
  updateRating(offerId: string, rating: number): Promise<DocumentType<OfferEntity> | null>;
  exists(documentId: string): Promise<boolean>;
  checkAuthor(documentId: string, authorId: string): Promise<boolean>;
}
