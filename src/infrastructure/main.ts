import fastify from "fastify";
import { DateProvider } from "@/adapter/@shared/date.provider.js";
import { IDProvider } from "@/adapter/@shared/id.provider.js";
import { ToDoCreateController } from "@/adapter/to-do/create/to-do.create.controller.js";
import { ToDoCreateValidator } from "@/adapter/to-do/create/to-do.create.validator.js";
import { ToDoRepository } from "@/adapter/to-do/to-do.repository.js";
import { ToDoCreateUseCase } from "@/core/application/use-case/to-do/create/to-do.create.usecase.js";

function main() {
	const repository = new ToDoRepository();
	const idProvider = new IDProvider();
	const dateProvider = new DateProvider();
	const validator = new ToDoCreateValidator();
	const usecase = new ToDoCreateUseCase(
		repository,
		idProvider,
		dateProvider,
		validator,
	);
	const controller = new ToDoCreateController(usecase);

	const app = fastify();

	app.post("/to-do", controller.invoke);

	app.listen({ port: 3000 }, (err, address) => {
		if (err) {
			console.error(err);
			process.exit(1);
		}
		console.log(`Server listening on ${address}`);
	});
}

main();
