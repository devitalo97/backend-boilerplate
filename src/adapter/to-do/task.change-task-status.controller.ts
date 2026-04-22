import type {
	ChangeTaskStatusUseCaseInputDTO,
	ChangeTaskStatusUseCaseOutputDTO,
	IChangeTaskStatusUseCase,
} from "@/core/application/use-case/to-do/change-task-status/task.change-task-status.use-case.types.js";
import {
	Controller,
	type ControllerHandleInputDTO,
	type ControllerHandleOutputDTO,
} from "../@shared/controller.js";

class ChangeTaskStatusController extends Controller {
	constructor(private usecase: IChangeTaskStatusUseCase) {
		super();
	}
	async handle(
		input: ControllerHandleInputDTO<
			Pick<ChangeTaskStatusUseCaseInputDTO, "toDoId" | "taskId">,
			Pick<ChangeTaskStatusUseCaseInputDTO, "done">
		>,
	): Promise<ControllerHandleOutputDTO<ChangeTaskStatusUseCaseOutputDTO>> {
		const { params, body } = input;
		const output = await this.usecase.execute({ ...params, ...body });
		return output;
	}
}

export { ChangeTaskStatusController };
