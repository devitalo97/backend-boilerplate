import { randomUUID } from "node:crypto";
import type { IIDProvider } from "@/core/application/port/outbound/id.provider.interface.js";

class NativeIDProvider implements IIDProvider {
	generate(): string {
		return randomUUID();
	}
}

export { NativeIDProvider };
