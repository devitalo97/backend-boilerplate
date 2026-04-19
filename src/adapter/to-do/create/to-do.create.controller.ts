import type {
	IToDoCreateUseCase,
	ToDoCreateUseCaseInputDTO,
	ToDoCreateUseCaseOutputDTO,
} from "@/core/application/use-case/to-do/create/to-do.create.usecase.types.js";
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
		input: ControllerHandleInputDTO<ToDoCreateUseCaseInputDTO>,
	): Promise<ControllerHandleOutputDTO<ToDoCreateUseCaseOutputDTO>> {
		const { body } = input;
		const output = await this.usecase.execute(body);
		return output;
	}
}

export { ToDoCreateController };
