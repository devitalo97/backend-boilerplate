interface IIDProvider {
	generate(): string;
}

abstract class AbstractIDProvider implements IIDProvider {
	abstract generate(): string;
}

export { AbstractIDProvider, type IIDProvider };
