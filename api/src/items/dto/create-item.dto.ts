import { IsString, IsInt, IsNotEmpty, Min, IsOptional, IsUrl } from 'class-validator'

export class CreateItemDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  type: string

  @IsString()
  @IsNotEmpty()
  category: string

  @IsInt()
  @Min(0)
  price: number

  @IsString()
  @IsOptional()
  @IsUrl({}, { message: 'Image must be a valid URL' })
  image?: string
}
