interface ICustomError<Details = unknown> extends Error {
	readonly details: Details | undefined;
}

class CustomError<Details = unknown> extends Error implements ICustomError {
	public readonly details: Details | undefined;

	constructor(message: string, details?: Details | undefined) {
		super(message);
		this.details = details;
	}
}

export { CustomError, type ICustomError };
