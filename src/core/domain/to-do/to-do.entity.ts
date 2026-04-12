type ToDoState = Readonly<{
	id: string;
	description: string;
	created_at: number;
	updated_at: number;
	items: string[];
}>;

class ToDo {
	private readonly id: string;
	private readonly created_at: number;
	private description: string;
	private updated_at: number;
	private items: string[];

	constructor(data: ToDoState) {
		this.id = data.id;
		this.description = data.description;
		this.items = [...data.items];
		this.created_at = data.created_at;
		this.updated_at = data.updated_at;
	}

	static create(
		data: Pick<ToDoState, "id" | "description" | "items">,
		timestamp: number,
	): ToDo {
		return new ToDo({
			id: data.id,
			description: data.description,
			items: data.items,
			created_at: timestamp,
			updated_at: timestamp,
		});
	}

	static restore(data: ToDoState): ToDo {
		return new ToDo(data);
	}

	public changeDescription(description: string, timestamp: number): void {
		this.description = description;
		this.refreshTimestamp(timestamp);
	}

	public addItem(item: string, timestamp: number): void {
		this.items.push(item);
		this.refreshTimestamp(timestamp);
	}

	public removeItem(item: string, timestamp: number): void {
		const index = this.items.indexOf(item);
		if (index > -1) {
			this.items.splice(index, 1);
			this.refreshTimestamp(timestamp);
		}
	}

	private refreshTimestamp(timestamp: number): void {
		this.updated_at = timestamp;
	}

	get getId(): string {
		return this.id;
	}

	get getItems(): readonly string[] {
		return Object.freeze([...this.items]);
	}

	public toState(): ToDoState {
		return {
			id: this.id,
			description: this.description,
			created_at: this.created_at,
			updated_at: this.updated_at,
			items: [...this.items],
		};
	}
}

export { ToDo, type ToDoState };
