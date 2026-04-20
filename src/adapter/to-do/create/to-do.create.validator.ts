import z from "zod";
import { AdapterError } from "@/adapter/@shared/adapter.error.js";
import type {
	IToDoCreateValidator,
	ToDoCreateUseCaseInputDTO,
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

	validate(input: ToDoCreateUseCaseInputDTO): void {
		const result = this.schema.safeParse(input);
		if (!result.success) {
			throw new AdapterError("Invalid input data during validation", {
				component: "ToDoCreateValidator",
				issues: result.error.issues.map((issue) => ({
					message: issue.message,
					path: issue.path,
				})),
			});
		}
	}
}

export { ToDoCreateValidator };
