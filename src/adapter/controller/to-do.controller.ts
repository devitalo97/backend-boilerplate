import type { ICreateToDoUseCase } from "@/core/application/use-case/create.to-do.usecase.js";
import type { IToDoCreatePresenter } from "../presenter/to-do.presenter.js";
import {
	AbstractBaseController,
	type HandleControllerInput,
	type HandleControllerOutput,
} from "./base.controller.js";

class ToDoCreateController extends AbstractBaseController {
	constructor(
		private usecase: ICreateToDoUseCase,
		private presenter: IToDoCreatePresenter,
	) {
		super();
	}
	async handle(input: HandleControllerInput): Promise<HandleControllerOutput> {
		const { body } = input;

		const output = await this.usecase.execute(
			body as { description: string; items: string[] },
		);

		const present = this.presenter.present(output);

		return {
			status: 201,
			response: present,
		};
	}
}

export { ToDoCreateController };
