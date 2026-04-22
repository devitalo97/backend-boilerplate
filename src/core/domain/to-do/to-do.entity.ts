import { Entity, type EntityData } from "../@shared/entity.js";
import { Task, type TaskData } from "./task.entity.js";

type ToDoData = EntityData &
	Readonly<{
		description: string;
		tasks: TaskData[];
	}>;

class ToDo extends Entity {
	private _description: string;
	private _tasks: Task[];

	constructor(data: ToDoData) {
		super(data.id, data.createdAt, data.updatedAt);
		this._description = data.description;
		this._tasks = data.tasks.map((task) => Task.restore(task));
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

	public findTaskById(id: string): Task | null {
		return this._tasks.find((task) => task.id === id) || null;
	}

	get description(): string {
		return this._description;
	}

	get tasks(): readonly Task[] {
		return Object.freeze([...this._tasks]);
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
