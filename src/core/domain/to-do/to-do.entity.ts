import { Task, type TaskData } from "./task.entity.js";

type ToDoData = Readonly<{
	id: string;
	description: string;
	createdAt: number;
	updatedAt: number;
	tasks: TaskData[];
}>;

class ToDo {
	private readonly _id: string;
	private readonly _createdAt: number;
	private _description: string;
	private _updatedAt: number;
	private _tasks: Task[];

	constructor(data: ToDoData) {
		this._id = data.id;
		this._description = data.description;
		this._tasks = data.tasks.map((task) => Task.restore(task));
		this._createdAt = data.createdAt;
		this._updatedAt = data.updatedAt;
	}

	static create(
		data: Pick<ToDoData, "id" | "description" | "tasks">,
		timestamp: number,
	): ToDo {
		return new ToDo({
			id: data.id,
			description: data.description,
			tasks: data.tasks,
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

	public addItem(item: Task, timestamp: number): void {
		this._tasks.push(item);
		this.refreshUpdatedAt(timestamp);
	}

	public removeItem(item: Task, timestamp: number): void {
		const index = this._tasks.indexOf(item);
		if (index > -1) {
			this._tasks.splice(index, 1);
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

	get tasks(): readonly Task[] {
		return Object.freeze([...this._tasks]);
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
			tasks: this._tasks.map((task) => task.toState()),
		};
	}
}

export { ToDo, type ToDoData };
