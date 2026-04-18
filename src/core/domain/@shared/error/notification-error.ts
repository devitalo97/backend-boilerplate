import type { CustomError } from "./error.interface.js";

interface INotificationError {
	add(error: CustomError): void;
	has(): boolean;
	get(): CustomError[];
	clean(): void;
}

class NotificationError implements INotificationError {
	private errors: CustomError[] = [];

	add(error: CustomError): void {
		this.errors.push(error);
	}

	has(): boolean {
		return this.errors.length > 0;
	}

	get(): CustomError[] {
		return this.errors;
	}

	clean(): void {
		this.errors = [];
	}
}

export { type INotificationError, NotificationError };
