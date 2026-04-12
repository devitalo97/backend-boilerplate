import z from "zod";
import type { IValidator } from "@/core/application/port/outbound/validator.interface.js";
import type { CreateToDoInputDTO } from "@/core/application/use-case/create.to-do.usecase.js";

class ToDoCreateValidator implements IValidator<CreateToDoInputDTO> {
	private schema = z.object({
		description: z.string().min(1).max(255),
		items: z.array(z.string()).min(1),
	});

	validate(input: CreateToDoInputDTO): void {
		this.schema.parse(input);
	}
}

export { ToDoCreateValidator };
