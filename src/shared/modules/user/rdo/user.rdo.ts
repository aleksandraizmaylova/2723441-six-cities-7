import { Expose } from 'class-transformer';
import { UserType } from '../../../types/index.js';
import { OfferRdo } from '../../offer/index.js';

export class UserRdo {
  @Expose()
  public id!: string ;

  @Expose()
  public email!: string ;

  @Expose()
  public name!: string;

  @Expose()
  public avatarPath!: string;

  @Expose()
  public userType!: UserType;

  @Expose()
  public favouriteOffers!: OfferRdo[];
}
