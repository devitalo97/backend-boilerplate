import { AbstractPresenter } from "@/core/application/@shared/presenter.interface.js";
import { CustomError } from "@/core/domain/@shared/error/error.interface.js";

type InputDTO = unknown;

type OutputDTO = {
	status: number;
	body:
		| string
		| {
				message: string;
				component: string | undefined;
				issues: unknown[] | undefined;
		  };
};

class HttpErrorPresenter extends AbstractPresenter<InputDTO, OutputDTO> {
	private statusMap: Record<string, number> = {
		AdapterError: 400,
		ApplicationError: 422,
		DomainError: 409,
	};

	present(input: InputDTO): OutputDTO {
		if (!(input instanceof CustomError)) {
			return {
				status: 500,
				body: "Internal Server Error",
			};
		}

		return {
			status: this.statusMap[input.constructor.name] || 400,
			body: {
				message: input.message,
				component: input.component,
				issues: input.issues,
			},
		};
	}
}

export {
	HttpErrorPresenter,
	type InputDTO as HttpErrorPresenterInputDTO,
	type OutputDTO as HttpErrorPresenterOutputDTO,
};
