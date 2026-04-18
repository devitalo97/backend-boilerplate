import type { AbstractUseCase } from "@/core/application/@shared/use-case.interface.js";
import type { IValidator } from "@/core/application/@shared/validator.interface.js";

type ToDoCreateInputDTO = {
	description: string;
	tasks: {
		title: string;
		description: string;
		done: boolean;
	}[];
};
type ToDoCreateOutputDTO = {
	id: string;
	description: string;
	tasks: {
		id: string;
		title: string;
		description: string;
		done: boolean;
		createdAt: number;
		updatedAt: number;
	}[];
	createdAt: number;
	updatedAt: number;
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
