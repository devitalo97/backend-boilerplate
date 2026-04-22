import type { FastifyInstance } from "fastify";
import type { IAdapterFactory } from "@/core/application/@shared/adapter-factory.interface.js";
import {
	type IToDoApplicationDependencies,
	ToDoApplicationFactory,
} from "@/core/application/use-case/to-do/to-do.application-factory.js";
import { DateProvider } from "../@shared/date.provider.js";
import { IDProvider } from "../@shared/id.provider.js";
import { ToDoCreateController } from "./create/to-do.create.controller.js";
import { ToDoCreateValidator } from "./create/to-do.create.validator.js";
import { ChangeTaskStatusController } from "./task.change-task-status.controller.js";
import { ToDoRepository } from "./to-do.repository.js";

interface IToDoAdapterDependencies {
	app: FastifyInstance;
}

class ToDoAdapterFactory
	implements IAdapterFactory<IToDoAdapterDependencies, void>
{
	setup(dependencies: IToDoAdapterDependencies): void {
		const { app } = dependencies;

		const applicationDependencies: IToDoApplicationDependencies = {
			repository: new ToDoRepository(),
			idProvider: new IDProvider(),
			dateProvider: new DateProvider(),
			validator: new ToDoCreateValidator(),
		};

		const application = new ToDoApplicationFactory().setup(
			applicationDependencies,
		);

		const createToDo = new ToDoCreateController(application.createToDo);
		const changeTaskStatus = new ChangeTaskStatusController(
			application.changeTaskStatus,
		);

		app.post("/to-do", createToDo.invoke);
		app.patch("/to-do/:toDoId/task/:taskId/status", changeTaskStatus.invoke);
	}
}

export { ToDoAdapterFactory };
