import { AbstractDateProvider } from "@/core/application/@shared/date.provider.interface.js";

class DateProvider extends AbstractDateProvider {
	now(): number {
		return Date.now();
	}
}

export { DateProvider };
