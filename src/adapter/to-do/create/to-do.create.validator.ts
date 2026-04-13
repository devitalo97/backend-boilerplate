import z from "zod";
import type {
	IToDoCreateValidator,
	ToDoCreateInputDTO,
} from "@/core/application/use-case/to-do/create/to-do.create.usecase.types.js";

class ToDoCreateValidator implements IToDoCreateValidator {
	private schema = z.object({
		description: z.string(),
		items: z.array(z.string()),
	});

	validate(input: ToDoCreateInputDTO): void {
		this.schema.parse(input);
	}
}

export { ToDoCreateValidator };
