import { Controller, Post, UploadedFile, UseInterceptors, BadRequestException } from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { S3Service } from '../s3/s3.service'
import { ImageFileType, UploadImageDto } from './dto/upload-image.dto'
import { v4 as uuidv4 } from 'uuid'
import axios from 'axios'

@Controller('upload')
export class UploadController {
  constructor(private readonly s3Service: S3Service) {}

  @Post('image')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: UploadImageDto.MAX_FILE_SIZE, // 3MB
      },
      fileFilter: (req, file, callback) => {
        const allowedMimeTypes = Object.values(ImageFileType)
        if (!allowedMimeTypes.includes(file.mimetype as ImageFileType)) {
          return callback(new BadRequestException(`File type must be one of: ${allowedMimeTypes.join(', ')}`), false)
        }
        callback(null, true)
      },
    }),
  )
  async uploadImage(@UploadedFile() file: Express.Multer.File): Promise<{ url: string; fileName: string }> {
    if (!file) {
      throw new BadRequestException('File is required')
    }

    try {
      // Generate a unique filename with original extension
      const fileExtension = file.originalname.split('.').pop()

      const fileName = `public/items/${uuidv4()}.${fileExtension}`

      // Get a signed URL for uploading
      const signedUrl = await this.s3Service.getSignedUrl(fileName, 'put')

      // Upload the file to S3 using the signed URL
      const response = await axios.put(signedUrl, file.buffer, {
        headers: {
          'Content-Type': file.mimetype,
        },
      })

      if (response.status !== 200) {
        throw new BadRequestException('Failed to upload file to S3')
      }

      // Generate the public URL for the file using S3Service method
      const fileUrl = this.s3Service.getPublicUrl(fileName)

      return {
        url: fileUrl,
        fileName,
      }
    } catch (error) {
      console.error('Failed to upload image:', error)
      throw new BadRequestException('Failed to upload image')
    }
  }
}
