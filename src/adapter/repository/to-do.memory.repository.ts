import type { ToDoState } from "@/core/domain/to-do/to-do.entity.js";
import type { IToDoRepository } from "@/core/domain/to-do/to-do.repository.interface.js";

class ToDoMemoryRepository implements IToDoRepository {
	delete(query: Partial<ToDoState>): Promise<void> {
		throw new Error("Method not implemented.");
	}

	findMany(query?: Partial<ToDoState>): Promise<ToDoState[]> {
		throw new Error("Method not implemented.");
	}

	findOne(query: Partial<ToDoState>): Promise<ToDoState | null> {
		throw new Error("Method not implemented.");
	}

	save(state: ToDoState): Promise<ToDoState> {
		throw new Error("Method not implemented.");
	}

	update(query: Partial<ToDoState>, state: ToDoState): Promise<ToDoState> {
		throw new Error("Method not implemented.");
	}
}

export { ToDoMemoryRepository };
