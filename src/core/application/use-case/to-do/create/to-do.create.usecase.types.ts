import type { AbstractUseCase } from "@/core/application/@shared/use-case.interface.js";
import type { IValidator } from "@/core/application/@shared/validator.interface.js";

type InputDTO = {
	description: string;
	tasks: {
		title: string;
		description: string;
		done: boolean;
	}[];
};
type OutputDTO = {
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

interface ICreateValidator extends IValidator<InputDTO> {}

interface ICreateUseCase extends AbstractUseCase<InputDTO, OutputDTO> {}

export type {
	ICreateUseCase as IToDoCreateUseCase,
	ICreateValidator as IToDoCreateValidator,
	InputDTO as ToDoCreateUseCaseInputDTO,
	OutputDTO as ToDoCreateUseCaseOutputDTO,
};
