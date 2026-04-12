import type { IDateProvider } from "@/core/application/port/outbound/date.provider.interface.js";

class NativeDateProvider implements IDateProvider {
	now(): number {
		return Date.now();
	}
}

export { NativeDateProvider };
