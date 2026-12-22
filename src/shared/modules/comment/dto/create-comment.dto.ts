import {IsNumber, Max, MaxLength, Min, MinLength} from 'class-validator';
import { CreateCommentValidationMessage } from './create-comment.messages.js';

export class CreateCommentDto {
  @MinLength(5, { message: CreateCommentValidationMessage.text.minLength })
  @MaxLength(1024, { message: CreateCommentValidationMessage.text.maxLength })
  public text!: string;

  @IsNumber({maxDecimalPlaces: 0}, {message: CreateCommentValidationMessage.rating.integer})
  @Min(1, { message: CreateCommentValidationMessage.rating.min })
  @Max(5, { message: CreateCommentValidationMessage.rating.max })
  public rating!: number;

  public userId!: string;
}
