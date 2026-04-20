import type { FastifyReply, FastifyRequest } from "fastify";
import { AbstractController } from "@/core/application/@shared/controller.interface.js";
import { HttpErrorPresenter } from "./http-error.presenter.js";

type InputDTO<Body = unknown, Params = unknown, Query = unknown> = {
	body: Body;
	params: Params;
	query: Query;
};

type OutputDTO<Output = unknown> = Output;

abstract class Controller extends AbstractController<
	[FastifyRequest, FastifyReply]
> {
	private presenter: HttpErrorPresenter = new HttpErrorPresenter();

	constructor() {
		super();
		this.invoke = this.invoke.bind(this);
	}

	abstract handle(input: InputDTO): Promise<OutputDTO>;

	async invoke(req: FastifyRequest, res: FastifyReply): Promise<void> {
		try {
			const input = {
				body: req.body,
				params: req.params,
				query: req.query,
			};
			const output = await this.handle(input);
			res.status(200).send(output);
		} catch (error: unknown) {
			const { status, body } = this.presenter.present(error);
			res.status(status).send(body);
		}
	}
}

export {
	Controller,
	type InputDTO as ControllerHandleInputDTO,
	type OutputDTO as ControllerHandleOutputDTO,
};
