import { randomUUID } from "node:crypto";
import { AbstractIDProvider } from "@/core/application/@shared/id.provider.interface.js";

class IDProvider extends AbstractIDProvider {
	generate(): string {
		return randomUUID();
	}
}

export { IDProvider };
