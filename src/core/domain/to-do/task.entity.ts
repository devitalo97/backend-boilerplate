import { Entity, type EntityData } from "../@shared/entity.js";

type TaskData = Readonly<
	EntityData & {
		title: string;
		description: string;
		isDone: boolean;
	}
>;

class Task extends Entity {
	private _title: string;
	private _description: string;
	private _isDone: boolean;

	constructor(data: TaskData) {
		super(data.id, data.createdAt, data?.updatedAt);
		this._title = data.title;
		this._description = data.description;
		this._isDone = data.isDone;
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

	get title(): string {
		return this._title;
	}

	get description(): string {
		return this._description;
	}

	get isDone(): boolean {
		return this._isDone;
	}
}

export { Task, type TaskData };
