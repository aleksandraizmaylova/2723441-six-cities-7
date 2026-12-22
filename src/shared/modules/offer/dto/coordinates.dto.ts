import { IsLatitude, IsLongitude, IsNumber } from 'class-validator';
import { CreateOfferValidationMessage } from './create-offer.messages.js';

export class CoordinatesDto {
  @IsNumber({}, { message: CreateOfferValidationMessage.coordinates.latitude })
  @IsLatitude({ message: CreateOfferValidationMessage.coordinates.latitude })
  public latitude!: number;

  @IsNumber({}, { message: CreateOfferValidationMessage.coordinates.longitude })
  @IsLongitude({ message: CreateOfferValidationMessage.coordinates.longitude })
  public longitude!: number;
}
