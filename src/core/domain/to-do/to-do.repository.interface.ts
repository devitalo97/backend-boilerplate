import type { IRepository } from "@/core/domain/@shared/repository.interface.js";
import type { ToDoState } from "@/core/domain/to-do/to-do.entity.js";

interface IToDoRepository extends IRepository<ToDoState> {}

export type { IToDoRepository };
