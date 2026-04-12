import type { AbstractUseCase } from "@/core/application/port/inbound/use-case.interface.js";
import type { IIDProvider } from "@/core/application/port/outbound/id.provider.interface.js";
import type { IValidator } from "@/core/application/port/outbound/validator.interface.js";
import { ToDo } from "@/core/domain/to-do/to-do.entity.js";
import type { IToDoRepository } from "@/core/domain/to-do/to-do.repository.interface.js";
import type { IDateProvider } from "../port/outbound/date.provider.interface.js";

type CreateToDoInputDTO = { description: string; items: string[] };
type CreateToDoOutputDTO = {
	id: string;
	description: string;
	items: string[];
	created_at: number;
};
interface ICreateToDoUseCase
	extends AbstractUseCase<CreateToDoInputDTO, CreateToDoOutputDTO> {}

class CreateToDoUseCase implements ICreateToDoUseCase {
	constructor(
		protected readonly repository: IToDoRepository,
		protected readonly idProvider: IIDProvider,
		protected readonly dateProvider: IDateProvider,
		protected readonly validator: IValidator<CreateToDoInputDTO>,
	) {}

	async execute(data: CreateToDoInputDTO): Promise<CreateToDoOutputDTO> {
		this.validator.validate(data);

		const id = this.idProvider.generate();

		const timestamp = this.dateProvider.now();

		const entity = ToDo.create(
			{
				id,
				description: data.description,
				items: data.items,
			},
			timestamp,
		);

		const state = entity.toState();

		await this.repository.save(state);

		const output: CreateToDoOutputDTO = {
			id,
			description: state.description,
			items: state.items,
			created_at: state.created_at,
		};

		return output;
	}
}

export {
	type CreateToDoInputDTO,
	type CreateToDoOutputDTO,
	CreateToDoUseCase,
	type ICreateToDoUseCase,
};
