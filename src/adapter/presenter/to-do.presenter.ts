import type { IPresenter } from "@/core/application/port/outbound/presenter.interface.js";
import type { CreateToDoOutputDTO } from "@/core/application/use-case/create.to-do.usecase.js";

type ToDoCreatePresenterOutputDTO = {
	todoId: string;
	label: string;
	tasks: string[];
	createdAt: number;
};

interface IToDoCreatePresenter
	extends IPresenter<CreateToDoOutputDTO, ToDoCreatePresenterOutputDTO> {}

class ToDoCreatePresenter implements IToDoCreatePresenter {
	present(data: CreateToDoOutputDTO): ToDoCreatePresenterOutputDTO {
		return {
			todoId: data.id,
			label: data.description,
			tasks: data.items,
			createdAt: data.created_at,
		};
	}
}

export { type IToDoCreatePresenter, ToDoCreatePresenter };
