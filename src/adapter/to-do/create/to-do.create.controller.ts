import type { IToDoCreateUseCase } from "@/core/application/use-case/to-do/create/to-do.create.usecase.types.js";
import {
	Controller,
	type ControllerHandleInputDTO,
	type ControllerHandleOutputDTO,
} from "../../@shared/controller.js";

class ToDoCreateController extends Controller {
	constructor(private usecase: IToDoCreateUseCase) {
		super();
	}
	async handle(
		input: ControllerHandleInputDTO,
	): Promise<ControllerHandleOutputDTO> {
		const { body } = input;
		const output = await this.usecase.execute(
			body as {
				description: string;
				tasks: { title: string; description: string; done: boolean }[];
			},
		);
		return output;
	}
}

export { ToDoCreateController };
