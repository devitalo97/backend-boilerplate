import type { IIDProvider } from "@/core/application/@shared/id.provider.interface.js";
import { Task } from "@/core/domain/to-do/task.entity.js";
import { ToDo } from "@/core/domain/to-do/to-do.entity.js";
import type { IToDoRepository } from "@/core/domain/to-do/to-do.repository.interface.js";
import type { IDateProvider } from "../../../@shared/date.provider.interface.js";
import type {
	IToDoCreateUseCase,
	IToDoCreateValidator,
	ToDoCreateInputDTO,
	ToDoCreateOutputDTO,
} from "./to-do.create.usecase.types.js";

class ToDoCreateUseCase implements IToDoCreateUseCase {
	constructor(
		protected readonly repository: IToDoRepository,
		protected readonly idProvider: IIDProvider,
		protected readonly dateProvider: IDateProvider,
		protected readonly validator: IToDoCreateValidator,
	) {}

	async execute(data: ToDoCreateInputDTO): Promise<ToDoCreateOutputDTO> {
		this.validator.validate(data);

		const id = this.idProvider.generate();

		const timestamp = this.dateProvider.now();

		const entity = ToDo.create(
			{
				id,
				description: data.description,
				tasks: [],
			},
			timestamp,
		);

		for (const task of data.tasks) {
			const timestamp = this.dateProvider.now();

			entity.addItem(
				Task.create(
					Object.assign(task, { id: this.idProvider.generate() }),
					timestamp,
				),
				timestamp,
			);
		}

		const state = entity.toState();

		await this.repository.create(state);

		const output: ToDoCreateOutputDTO = state;

		return output;
	}
}

export { ToDoCreateUseCase };
