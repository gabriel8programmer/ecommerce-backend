interface HttpErrorExtraOptions {
	description: string
	error: string
}

export class HttpError extends Error {
	status: number
	message: string
	description?: string
	error?: string

	constructor(status: number, message: string, extraOptions?: Partial<HttpErrorExtraOptions>) {
		super()
		this.status = status
		this.message = message
		this.description = extraOptions?.description
		this.error = extraOptions?.error
	}
}
