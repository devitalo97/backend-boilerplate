import z from "zod";
import type {
	IToDoCreateValidator,
	ToDoCreateInputDTO,
} from "@/core/application/use-case/to-do/create/to-do.create.usecase.types.js";

class ToDoCreateValidator implements IToDoCreateValidator {
	private schema = z.object({
		description: z.string(),
		tasks: z.array(
			z.object({
				title: z.string(),
				description: z.string(),
				done: z.boolean(),
			}),
		),
	});

	validate(input: ToDoCreateInputDTO): void {
		this.schema.parse(input);
	}
}

export { ToDoCreateValidator };
