import type { FastifyReply, FastifyRequest } from "fastify";
import { AbstractController } from "@/core/application/port/inbound/controller.interface.js";

type HandleControllerInput = {
	body: unknown;
	query: unknown;
	params: unknown;
	headers: unknown;
};

type HandleControllerOutput = {
	status: number;
	response: unknown;
};

abstract class AbstractBaseController extends AbstractController<
	[FastifyRequest, FastifyReply]
> {
	abstract handle(
		input: HandleControllerInput,
	): Promise<HandleControllerOutput>;

	invoke = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
		try {
			const input: HandleControllerInput = {
				body: req.body,
				query: req.query,
				params: req.params,
				headers: req.headers,
			};
			const { status, response } = await this.handle(input);
			res.status(status).send(response);
		} catch (error) {
			console.error(error);
			res.status(500).send({ message: "Internal server error" });
		}
	};
}

export {
	AbstractBaseController,
	type HandleControllerInput,
	type HandleControllerOutput,
};
