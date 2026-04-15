import type { IRepository } from "@/core/domain/@shared/repository.interface.js";
import type { ToDoData } from "@/core/domain/to-do/to-do.entity.js";

interface IToDoRepository extends IRepository<ToDoData> {}

export type { IToDoRepository };
