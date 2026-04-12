interface IUseCase<Input, Output> {
	execute(input: Input): Promise<Output>;
}

abstract class AbstractUseCase<Input, Output>
	implements IUseCase<Input, Output>
{
	abstract execute(input: Input): Promise<Output>;
}

export { AbstractUseCase, type IUseCase };
