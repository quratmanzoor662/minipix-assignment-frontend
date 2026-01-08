export class ApiError extends Error {
  statusCode?: number
  data?: unknown
  
  constructor(
    message: string,
    statusCode?: number,
    data?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.data = data
  }
}

export function handleApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error
  }
  
  if (error instanceof Error) {
    return new ApiError(error.message)
  }
  
  return new ApiError('An unknown error occurred')
}
