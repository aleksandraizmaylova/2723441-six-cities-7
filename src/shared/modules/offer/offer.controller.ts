import { inject, injectable } from 'inversify';
import { Request, Response } from 'express';
import { BaseController, HttpMethod } from '../../libs/rest/index.js';
import { Logger } from '../../libs/logger/index.js';
import {City, Component} from '../../types/index.js';
import { OfferService } from './offer-service.interface.js';
import { fillDTO } from '../../helpers/index.js';
import { OfferRdo, FullOfferRdo } from './rdo/offer.rdo.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { AuthorizedUserDto } from '../user/dto/authorized-user.dto.js';
import { UserService } from '../user/index.js';

export type ParamOfferId = {
  offerId: string;
};

@injectable()
export class OfferController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: Logger,
    @inject(Component.OfferService) private readonly offerService: OfferService,
    @inject(Component.UserService) private readonly userService: UserService,
  ) {
    super(logger);

    this.logger.info('Register routes for OfferController…');

    this.addRoute({ path: '/', method: HttpMethod.Get, handler: this.index });
    this.addRoute({ path: '/create', method: HttpMethod.Post, handler: this.create });
    this.addRoute({ path: '/favourite', method: HttpMethod.Get, handler: this.getFavourites });
    this.addRoute({ path: '/favourite/:offerId/add', method: HttpMethod.Post, handler: this.addFavourite });
    this.addRoute({ path: '/favourite/:offerId/delete', method: HttpMethod.Delete, handler: this.deleteFavourite });
    this.addRoute({ path: '/:offerId', method: HttpMethod.Get, handler: this.get });
    this.addRoute({ path: '/:offerId/edit', method: HttpMethod.Put, handler: this.edit });
    this.addRoute({ path: '/:offerId/delete', method: HttpMethod.Delete, handler: this.delete });
    this.addRoute({ path: '/:city/premium', method: HttpMethod.Get, handler: this.getPremiumByCity });
  }

  public async index(_req: Request, res: Response): Promise<void> {
    const offers = await this.offerService.find();
    this.ok(res, fillDTO(OfferRdo, offers));
  }

  public async create(
    { body }: Request<Record<string, unknown>, Record<string, unknown>, { createDto: CreateOfferDto, authDto: AuthorizedUserDto }>,
    res: Response
  ): Promise<void> {
    const result = await this.offerService.create(body.createDto, body.authDto);
    this.created(res, fillDTO(FullOfferRdo, result));
  }

  public async get(
    { params }: Request<ParamOfferId>,
    res: Response
  ): Promise<void> {
    const offer = await this.offerService.findById(params.offerId);
    this.ok(res, fillDTO(FullOfferRdo, offer));
  }

  public async edit(
    { params, body }: Request<ParamOfferId, Record<string, unknown>, { updateDto: UpdateOfferDto, authDto: AuthorizedUserDto }>,
    res: Response
  ): Promise<void> {
    const result = await this.offerService.updateById(params.offerId, body.updateDto, body.authDto);
    this.ok(res, fillDTO(FullOfferRdo, result));
  }

  public async delete(
    { params, body }: Request<ParamOfferId, Record<string, unknown>, AuthorizedUserDto>,
    res: Response
  ): Promise<void> {
    await this.offerService.deleteById(params.offerId, body);
    this.noContent(res, null);
  }

  public async getPremiumByCity(
    { params }: Request<{city: City}>,
    res: Response
  ): Promise<void> {
    const offers = await this.offerService.findPremiumByCity(params.city);
    this.ok(res, fillDTO(OfferRdo, offers));
  }

  public async getFavourites(
    { body }: Request<Record<string, unknown>, Record<string, unknown>, AuthorizedUserDto>,
    res: Response
  ): Promise<void> {
    const offers = await this.userService.getFavourites(body);
    this.ok(res, fillDTO(OfferRdo, offers));
  }

  public async addFavourite(
    { params, body }: Request<ParamOfferId, Record<string, unknown>, AuthorizedUserDto>,
    res: Response
  ): Promise<void> {
    const offer = await this.userService.addFavourite(body, params.offerId);
    this.ok(res, fillDTO(FullOfferRdo, offer));
  }

  public async deleteFavourite(
    { params, body }: Request<ParamOfferId, Record<string, unknown>, AuthorizedUserDto>,
    res: Response
  ): Promise<void> {
    await this.userService.deleteFavourite(body, params.offerId);
    this.noContent(res, null);
  }
}
