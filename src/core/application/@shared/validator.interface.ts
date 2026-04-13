interface IValidator<Input> {
	validate(input: Input): void;
}

abstract class AbstractValidator<Input> implements IValidator<Input> {
	abstract validate(input: Input): void;
}

export { AbstractValidator, type IValidator };
