import { AbstractEncryptProvider } from "@/core/application/@shared/encrypt.provider.interface.js";

class EncryptProvider extends AbstractEncryptProvider {
	encrypt(value: string): string {
		return value;
	}
	decrypt(value: string): string {
		return value;
	}
}

export { EncryptProvider };
