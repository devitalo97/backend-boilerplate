import { ApplicationError } from "@/core/application/@shared/application.error.js";
import type { IDateProvider } from "@/core/application/@shared/date.provider.interface.js";
import { DomainError } from "@/core/domain/@shared/error/domain.error.js";
import { ToDo } from "@/core/domain/to-do/to-do.entity.js";
import type { IToDoRepository } from "@/core/domain/to-do/to-do.repository.interface.js";
import type {
	ChangeTaskStatusUseCaseInputDTO,
	ChangeTaskStatusUseCaseOutputDTO,
	IChangeTaskStatusUseCase,
} from "./task.change-task-status.use-case.types.js";

class ChangeTaskStatusUseCase implements IChangeTaskStatusUseCase {
	constructor(
		protected readonly repository: IToDoRepository,
		protected readonly dateProvider: IDateProvider,
	) {}

	async execute(
		input: ChangeTaskStatusUseCaseInputDTO,
	): Promise<ChangeTaskStatusUseCaseOutputDTO> {
		const { toDoId, taskId, done } = input;

		const toDoData = await this.repository.findOne({ id: toDoId });
		if (!toDoData) {
			throw new ApplicationError("ToDo not found");
		}

		const toDo = ToDo.restore(toDoData);

		const task = toDo.findTaskById(taskId);

		if (!task) {
			throw new DomainError("Task not found");
		}

		task.changeStatus(done, this.dateProvider.now());

		const state = toDo.toState();

		await this.repository.update({ id: toDoId }, state);

		return state;
	}
}

export { ChangeTaskStatusUseCase };
