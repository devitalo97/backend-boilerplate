import type { AbstractUseCase } from "@/core/application/@shared/use-case.interface.js";

type InputDTO = {
	toDoId: string;
	taskId: string;
	done: boolean;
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

interface IChangeTaskStatusUseCase
	extends AbstractUseCase<InputDTO, OutputDTO> {}

export type {
	IChangeTaskStatusUseCase,
	InputDTO as ChangeTaskStatusUseCaseInputDTO,
	OutputDTO as ChangeTaskStatusUseCaseOutputDTO,
};
