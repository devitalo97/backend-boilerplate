import type { IToDoRepository } from "@/core/domain/to-do/to-do.repository.interface.js";
import type { IApplicationFactory } from "../../@shared/application-factory.interface.js";
import type { IDateProvider } from "../../@shared/date.provider.interface.js";
import type { IIDProvider } from "../../@shared/id.provider.interface.js";
import { ToDoCreateUseCase } from "./create/to-do.create.usecase.js";
import type {
	IToDoCreateUseCase,
	IToDoCreateValidator,
} from "./create/to-do.create.usecase.types.js";

interface IToDoApplication {
	createToDo: IToDoCreateUseCase;
}

interface IToDoApplicationDependencies {
	repository: IToDoRepository;
	idProvider: IIDProvider;
	dateProvider: IDateProvider;
	validator: IToDoCreateValidator;
}

interface IToDoApplicationFactory
	extends IApplicationFactory<IToDoApplicationDependencies, IToDoApplication> {}

class ToDoApplicationFactory implements IToDoApplicationFactory {
	setup(dependencies: IToDoApplicationDependencies): IToDoApplication {
		const { repository, idProvider, dateProvider, validator } = dependencies;

		const createToDo = new ToDoCreateUseCase(
			repository,
			idProvider,
			dateProvider,
			validator,
		);

		return {
			createToDo,
		};
	}
}

export type {
	IToDoApplication,
	IToDoApplicationDependencies,
	IToDoApplicationFactory,
};
export { ToDoApplicationFactory };
