export interface ApiResponse {
  [key: string]: {
    type: 'folder' | 'file',
    children?: ApiResponse
  }
}