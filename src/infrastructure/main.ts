import fastify from "fastify";
import { ToDoAdapterFactory } from "@/adapter/to-do/to-do.adapter-factory.js";

async function main() {
	const app = fastify();

	new ToDoAdapterFactory().setup({ app });

	app.listen({ port: 3000 }, (err, address) => {
		if (err) {
			console.error(err);
			process.exit(1);
		}
		console.log(`Server listening on ${address}`);
	});
}

main();
