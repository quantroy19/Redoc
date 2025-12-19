import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common'
import {
  S3_ACCESS_KEY_ID,
  S3_BUCKET,
  S3_CUSTOM_DOMAIN,
  S3_FORCE_PATH_STYLE,
  S3_REGION,
  S3_SECRET_ACCESS_KEY,
  S3_URL,
} from 'src/env'
import { GetObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

@Injectable()
export class S3Service implements OnModuleInit, OnModuleDestroy {
  private s3Client: S3Client

  onModuleInit() {
    this.s3Client = new S3Client({
      region: S3_REGION,
      endpoint: S3_URL,
      credentials: {
        accessKeyId: S3_ACCESS_KEY_ID,
        secretAccessKey: S3_SECRET_ACCESS_KEY,
      },
      forcePathStyle: S3_FORCE_PATH_STYLE,
      maxAttempts: 3,
    })
  }

  onModuleDestroy() {
    if (this.s3Client) {
      this.s3Client.destroy()
    }
  }

  S3Client(): S3Client {
    if (!this.s3Client) {
      this.onModuleInit()
    }
    return this.s3Client
  }

  async checkFileExists(key: string): Promise<boolean> {
    try {
      const command = new HeadObjectCommand({
        Bucket: S3_BUCKET,
        Key: key,
      })
      await this.S3Client().send(command)
      return true
    } catch (error) {
      console.error('Failed to check file exists:', error)
      return false
    }
  }

  /**
   * Generate public URL for a file
   * If custom domain is configured, use it instead of the default S3 URL
   */
  getPublicUrl(key: string): string {
    if (S3_CUSTOM_DOMAIN) {
      // Use custom domain (e.g., images.example.com)
      return `https://${S3_CUSTOM_DOMAIN}/${key}`
    }

    // Fallback to default S3 URL
    if (S3_FORCE_PATH_STYLE) {
      return `${S3_URL}/${S3_BUCKET}/${key}`
    } else {
      const baseUrl = S3_URL.replace('https://', '').replace('http://', '')
      return `https://${S3_BUCKET}.${baseUrl}/${key}`
    }
  }

  async getSignedUrl(filePath: string, option: string = 'put') {
    try {
      const command =
        option == 'put'
          ? new PutObjectCommand({
              Bucket: S3_BUCKET,
              Key: filePath,
            })
          : new GetObjectCommand({
              Bucket: S3_BUCKET,
              Key: filePath,
            })

      return await getSignedUrl(this.S3Client(), command, { expiresIn: 600 })
    } catch (e) {
      throw new Error(e instanceof Error ? e.message : String(e))
    }
  }
}
