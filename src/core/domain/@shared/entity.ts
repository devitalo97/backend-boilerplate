type EntityData = Readonly<{
	id: string;
	createdAt: number;
	updatedAt?: number | undefined;
}>;

class Entity {
	protected readonly _id: string;
	protected readonly _createdAt: number;
	protected _updatedAt: number | undefined;

	constructor(id: string, createdAt: number, updatedAt?: number) {
		this._id = id;
		this._createdAt = createdAt;
		this._updatedAt = updatedAt;
	}

	get id(): string {
		return this._id;
	}

	get createdAt(): number {
		return this._createdAt;
	}

	get updatedAt(): number | undefined {
		return this._updatedAt;
	}

	protected refreshUpdatedAt(timestamp: number): void {
		this._updatedAt = timestamp;
	}
}

export { Entity, type EntityData };
