import { Matches } from 'class-validator';

export class UploadAvatarDto {
  @Matches(/\.(png|jpg|jpeg)$/i, {})
  public avatarPath!: string;
}
