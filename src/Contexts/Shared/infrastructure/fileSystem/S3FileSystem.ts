import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { getSignedUrl as awsGetSignedUrl } from '@aws-sdk/s3-request-presigner'
import { FileSystemDefinition } from '@Shared/domain/fileSystem/FileSystemDefinition'
import { S3FileSystemConfig } from './S3FileSystemConfigFactory'

const PRESIGNED_EXPIRES_SECONDS = 3600

export class S3FileSystem implements FileSystemDefinition {
  private readonly s3Client: S3Client

  constructor (private readonly config: S3FileSystemConfig) {
    this.s3Client = new S3Client({
      region: this.config.region,
      credentials: {
        accessKeyId: this.config.accessKey,
        secretAccessKey: this.config.secret
      }
    })
  }

  async getPresignedUrl (route: string): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.config.bucket,
      Key: route
    })
    return awsGetSignedUrl(this.s3Client, command, { expiresIn: PRESIGNED_EXPIRES_SECONDS })
  }

  async getSignedUrl (key: string): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.config.bucket,
      Key: key
    })
    return awsGetSignedUrl(this.s3Client, command, { expiresIn: PRESIGNED_EXPIRES_SECONDS })
  }
}
