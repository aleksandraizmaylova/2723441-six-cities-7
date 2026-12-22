import {OfferService} from './offer-service.interface.js';
import {CreateOfferDto} from './dto/create-offer.dto.js';
import {DocumentType, types} from '@typegoose/typegoose';
import {OfferEntity} from './offer.entity.js';
import {City, Component, SortType} from '../../types/index.js';
import {inject} from 'inversify';
import {Logger} from '../../libs/logger/index.js';
import {UpdateOfferDto} from './dto/update-offer.dto.js';
import {DEFAULT_OFFER_COUNT, PREMIUM_OFFER_COUNT} from './offer.constant.js';
import {TokenPayload} from '../auth/index.js';
import {UserEntity} from '../user/index.js';

export class DefaultOfferService implements OfferService {
  constructor(
    @inject(Component.Logger) private readonly logger: Logger,
    @inject(Component.OfferModel) private readonly offerModel: types.ModelType<OfferEntity>,
    @inject(Component.UserModel) private readonly userModel: types.ModelType<UserEntity>
  ) {}

  public async create(dto: CreateOfferDto): Promise<DocumentType<OfferEntity>> {
    const result = await this.offerModel.create(dto);
    this.logger.info(`New offer created: ${dto.title}`);
    return result.populate('authorId');
  }

  public async updateById(id: string, dto: UpdateOfferDto): Promise<DocumentType<OfferEntity> | null> {
    return this.offerModel
      .findByIdAndUpdate(id, dto, {new: true})
      .populate(['authorId'])
      .exec();
  }

  public async deleteById(id: string): Promise<DocumentType<OfferEntity> | null> {
    return this.offerModel
      .findByIdAndDelete(id)
      .exec();
  }

  public async findById(tokenPayload: TokenPayload, id: string): Promise<DocumentType<OfferEntity> | null> {
    const offer = await this.offerModel
      .findById(id)
      .populate(['authorId'])
      .exec();

    if (!offer) {
      return null;
    }
    if(!tokenPayload || !tokenPayload.id) {
      return offer;
    }

    const user = await this.userModel
      .findById(tokenPayload.id)
      .select('favouriteOffers')
      .exec();
    const favouriteIds = new Set(
      user?.favouriteOffers?.map((favId) => favId.toString()) ?? []
    );

    offer.isFavourite = favouriteIds.has(offer._id.toString());
    return offer;
  }

  public async find(tokenPayload: TokenPayload, count? : string): Promise<DocumentType<OfferEntity>[]> {
    const limit = Number(count ?? DEFAULT_OFFER_COUNT);
    const offers = await this.offerModel
      .find()
      .sort({ createdAt: SortType.Down })
      .limit(limit)
      .exec();

    if (!tokenPayload || !tokenPayload.id) {
      return offers;
    }

    const user = await this.userModel
      .findById(tokenPayload.id)
      .select('favouriteOffers')
      .exec();
    const favouriteIds = new Set(
      user?.favouriteOffers?.map((favId) => favId.toString()) ?? []
    );

    for (const offer of offers) {
      offer.isFavourite = favouriteIds.has(offer._id.toString());
    }

    return offers;
  }

  public async findPremiumByCity(tokenPayload: TokenPayload, city: City): Promise<DocumentType<OfferEntity>[]> {
    const offers = await this.offerModel
      .find({ city: city, isPremium: true })
      .sort({ createdAt: SortType.Down })
      .limit(PREMIUM_OFFER_COUNT)
      .exec();

    if (!tokenPayload || !tokenPayload.id) {
      return offers;
    }

    const user = await this.userModel
      .findById(tokenPayload.id)
      .select('favouriteOffers')
      .exec();
    const favouriteIds = new Set(
      user?.favouriteOffers?.map((favId) => favId.toString()) ?? []
    );

    for (const offer of offers) {
      offer.isFavourite = favouriteIds.has(offer._id.toString());
    }

    return offers;
  }

  incCommentCount(offerId: string): Promise<DocumentType<OfferEntity> | null> {
    return this.offerModel
      .findByIdAndUpdate(offerId, {'$inc': { commentsCount: 1, }}).exec();
  }

  updateRating(offerId: string, newRating: number): Promise<DocumentType<OfferEntity> | null> {
    return this.offerModel
      .findByIdAndUpdate(offerId, [
        { $set: {
          ratingsCount: { $add: [{ $ifNull: ['$ratingsCount', 0] }, 1] },
          ratingsSum: { $add: [{ $ifNull: ['$ratingsSum', 0] }, newRating] }
        }},
        {$set: { rating: { $round: [{ $divide: ['$ratingsSum', '$ratingsCount'] }, 1] } }}
      ],
      { updatePipeline: true, returnDocument: 'after' })
      .exec();
  }

  public async exists(documentId: string): Promise<boolean> {
    return (await this.offerModel.exists({_id: documentId})) !== null;
  }

  public async checkAuthor(documentId: string, authorId: string): Promise<boolean> {
    const offer = await this.offerModel.findById(documentId).exec();
    if (!offer) {
      return false;
    }

    return offer.authorId?.toString() === authorId;
  }
}
