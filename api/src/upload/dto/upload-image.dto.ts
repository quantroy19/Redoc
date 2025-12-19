import { IsEnum } from 'class-validator'

export enum ImageFileType {
  PNG = 'image/png',
  JPEG = 'image/jpeg',
  JPG = 'image/jpg',
  WEBP = 'image/webp',
}

export class UploadImageDto {
  @IsEnum(ImageFileType, { message: 'File type must be PNG, JPEG, JPG, or WEBP' })
  type: ImageFileType

  // Max file size: 3MB (3 * 1024 * 1024 bytes)
  static readonly MAX_FILE_SIZE = 3 * 1024 * 1024
}
