import { AbstractHashProvider } from "@/core/application/@shared/hash.provider.interface.js";

class HashProvider extends AbstractHashProvider {
	hash(value: string): string {
		return value;
	}
	compare(value: string, hash: string): boolean {
		return value === hash;
	}
}

export { HashProvider };
