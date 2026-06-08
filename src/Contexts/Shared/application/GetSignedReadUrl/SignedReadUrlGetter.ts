import { FileSystemDefinition } from '@Shared/domain/fileSystem/FileSystemDefinition'

export class SignedReadUrlGetter {
  constructor (private readonly fileSystem: FileSystemDefinition) {}

  async run (key: string): Promise<string> {
    return this.fileSystem.getSignedUrl(key)
  }
}
