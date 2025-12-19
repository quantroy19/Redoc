import { IsString, IsInt, IsNotEmpty, Min } from 'class-validator'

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
}
