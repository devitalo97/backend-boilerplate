type TaskData = Readonly<{
	id: string;
	title: string;
	description: string;
	createdAt: number;
	updatedAt: number;
	isDone: boolean;
}>;

class Task {
	private readonly _id: string;
	private readonly _createdAt: number;
	private _title: string;
	private _description: string;
	private _updatedAt: number;
	private _isDone: boolean;

	constructor(data: TaskData) {
		this._id = data.id;
		this._title = data.title;
		this._description = data.description;
		this._isDone = data.isDone;
		this._createdAt = data.createdAt;
		this._updatedAt = data.updatedAt;
	}

	static create(
		data: Pick<TaskData, "id" | "title" | "description" | "isDone">,
		timestamp: number,
	): Task {
		return new Task({
			id: data.id,
			title: data.title,
			description: data.description,
			isDone: data.isDone,
			createdAt: timestamp,
			updatedAt: timestamp,
		});
	}

	static restore(data: TaskData): Task {
		return new Task(data);
	}

	private refreshUpdatedAt(timestamp: number): void {
		this._updatedAt = timestamp;
	}

	public changeDescription(description: string, timestamp: number): void {
		this._description = description;
		this.refreshUpdatedAt(timestamp);
	}

	public done(timestamp: number): void {
		this._isDone = true;
		this.refreshUpdatedAt(timestamp);
	}

	public undone(timestamp: number): void {
		this._isDone = false;
		this.refreshUpdatedAt(timestamp);
	}

	public toState(): TaskData {
		return {
			id: this._id,
			title: this._title,
			description: this._description,
			isDone: this._isDone,
			createdAt: this._createdAt,
			updatedAt: this._updatedAt,
		};
	}

	get id(): string {
		return this._id;
	}

	get title(): string {
		return this._title;
	}

	get description(): string {
		return this._description;
	}

	get isDone(): boolean {
		return this._isDone;
	}

	get createdAt(): number {
		return this._createdAt;
	}

	get updatedAt(): number {
		return this._updatedAt;
	}
}

export { Task, type TaskData };
