import type { FastifyReply, FastifyRequest } from "fastify";
import { AbstractController } from "@/core/application/@shared/controller.interface.js";

type ControllerHandleInputDTO = {
	body: unknown;
	params: unknown;
	query: unknown;
};

type ControllerHandleOutputDTO = unknown;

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
			console.error(error);
			res.status(500).send("Internal Server Error");
		}
	}
}

export {
	Controller,
	type ControllerHandleInputDTO,
	type ControllerHandleOutputDTO,
};
