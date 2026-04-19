import type { FastifyReply, FastifyRequest } from "fastify";
import { ApplicationError } from "@/core/application/@shared/application.error.js";
import { AbstractController } from "@/core/application/@shared/controller.interface.js";
import { CustomError } from "@/core/domain/@shared/error/error.interface.js";
import { AdapterError } from "./adapter.error.js";

type ControllerHandleInputDTO<
	Body = unknown,
	Params = unknown,
	Query = unknown,
> = {
	body: Body;
	params: Params;
	query: Query;
};

type ControllerHandleOutputDTO<Output = unknown> = Output;

abstract class Controller extends AbstractController<
	[FastifyRequest, FastifyReply]
> {
	constructor() {
		super();
		this.invoke = this.invoke.bind(this);
	}
	abstract handle(
		input: ControllerHandleInputDTO,
	): Promise<ControllerHandleOutputDTO>;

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
			if (error instanceof CustomError) {
				res.status(400).send({
					layer:
						error instanceof AdapterError
							? "Adapter"
							: error instanceof ApplicationError
								? "Application"
								: "Domain",
					message: error.message,
					component: error.component,
					issues: error.issues,
				});
			} else {
				res.status(500).send("Internal Server Error");
			}
		}
	}
}

export {
	Controller,
	type ControllerHandleInputDTO,
	type ControllerHandleOutputDTO,
};
