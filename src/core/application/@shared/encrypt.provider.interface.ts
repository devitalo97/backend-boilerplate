interface IEncryptProvider {
	encrypt(value: string): string;
	decrypt(value: string): string;
}

abstract class AbstractEncryptProvider implements IEncryptProvider {
	abstract encrypt(value: string): string;
	abstract decrypt(value: string): string;
}

export { AbstractEncryptProvider, type IEncryptProvider };
