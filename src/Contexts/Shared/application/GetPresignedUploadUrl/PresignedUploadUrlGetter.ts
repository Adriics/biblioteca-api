import { FileSystemDefinition } from '@Shared/domain/fileSystem/FileSystemDefinition'

export class PresignedUploadUrlGetter {
  constructor (private readonly fileSystem: FileSystemDefinition) {}

  async run (key: string): Promise<string> {
    return this.fileSystem.getPresignedUrl(key)
  }
}
