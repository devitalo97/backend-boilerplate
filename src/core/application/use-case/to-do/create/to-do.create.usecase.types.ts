import type { AbstractUseCase } from "@/core/application/@shared/use-case.interface.js";
import type { IValidator } from "@/core/application/@shared/validator.interface.js";
import type { TaskData } from "@/core/domain/to-do/task.entity.js";

type ToDoCreateInputDTO = { description: string; tasks: TaskData[] };
type ToDoCreateOutputDTO = {
	id: string;
	description: string;
	tasks: TaskData[];
	createdAt: number;
};

interface IToDoCreateValidator extends IValidator<ToDoCreateInputDTO> {}

interface IToDoCreateUseCase
	extends AbstractUseCase<ToDoCreateInputDTO, ToDoCreateOutputDTO> {}

export type {
	IToDoCreateUseCase,
	IToDoCreateValidator,
	ToDoCreateInputDTO,
	ToDoCreateOutputDTO,
};
