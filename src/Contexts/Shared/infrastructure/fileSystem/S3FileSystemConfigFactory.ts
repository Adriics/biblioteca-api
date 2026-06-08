
export type S3FileSystemConfig = {
    secret: string,
    accessKey: string,
    bucket: string,
    region: string
}

export class S3FileSystemConfigFactory {
  static create (): S3FileSystemConfig {
    return {
      secret: process.env.AWS_SECRET!,
      accessKey: process.env.AWS_ACCESS_KEY!,
      bucket: process.env.AWS_BUCKET!,
      region: process.env.AWS_REGION!
    }
  }
}