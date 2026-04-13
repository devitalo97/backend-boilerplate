import type { AbstractUseCase } from "@/core/application/@shared/use-case.interface.js";
import type { IValidator } from "@/core/application/@shared/validator.interface.js";

type ToDoCreateInputDTO = { description: string; items: string[] };
type ToDoCreateOutputDTO = {
	id: string;
	description: string;
	items: string[];
	created_at: number;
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
