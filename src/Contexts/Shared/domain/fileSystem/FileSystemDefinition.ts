

export interface FileSystemDefinition {
    getPresignedUrl (route: string): Promise<string>
    getSignedUrl (key: string): Promise<string>
}