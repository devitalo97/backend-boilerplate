interface IHashProvider {
	hash(value: string): string;
	compare(value: string, hash: string): boolean;
}

abstract class AbstractHashProvider implements IHashProvider {
	abstract hash(value: string): string;
	abstract compare(value: string, hash: string): boolean;
}

export { AbstractHashProvider, type IHashProvider };
