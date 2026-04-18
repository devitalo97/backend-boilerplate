type ToDoData = Readonly<{
	id: string;
	description: string;
	createdAt: number;
	updatedAt: number;
	items: string[];
}>;

class ToDo {
	private readonly _id: string;
	private readonly _createdAt: number;
	private _description: string;
	private _updatedAt: number;
	private _items: string[];

	constructor(data: ToDoData) {
		this._id = data.id;
		this._description = data.description;
		this._items = [...data.items];
		this._createdAt = data.createdAt;
		this._updatedAt = data.updatedAt;
	}

	static create(
		data: Pick<ToDoData, "id" | "description" | "items">,
		timestamp: number,
	): ToDo {
		return new ToDo({
			id: data.id,
			description: data.description,
			items: data.items,
			createdAt: timestamp,
			updatedAt: timestamp,
		});
	}

	static restore(data: ToDoData): ToDo {
		return new ToDo(data);
	}

	public changeDescription(description: string, timestamp: number): void {
		this._description = description;
		this.refreshUpdatedAt(timestamp);
	}

	public addItem(item: string, timestamp: number): void {
		this._items.push(item);
		this.refreshUpdatedAt(timestamp);
	}

	public removeItem(item: string, timestamp: number): void {
		const index = this._items.indexOf(item);
		if (index > -1) {
			this._items.splice(index, 1);
			this.refreshUpdatedAt(timestamp);
		}
	}

	private refreshUpdatedAt(timestamp: number): void {
		this._updatedAt = timestamp;
	}

	get id(): string {
		return this._id;
	}

	get description(): string {
		return this._description;
	}

	get items(): readonly string[] {
		return Object.freeze([...this._items]);
	}

	get createdAt(): number {
		return this._createdAt;
	}

	get updatedAt(): number {
		return this._updatedAt;
	}

	public toState(): ToDoData {
		return {
			id: this._id,
			description: this._description,
			createdAt: this._createdAt,
			updatedAt: this._updatedAt,
			items: [...this._items],
		};
	}
}

export { ToDo, type ToDoData };
