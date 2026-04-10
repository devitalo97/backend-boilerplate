interface UseCase<Input, Output> {
	execute(data: Input): Promise<Output>;
}

abstract class AbstractUseCase<Input, Output>
	implements UseCase<Input, Output>
{
	abstract execute(data: Input): Promise<Output>;
}

export type { AbstractUseCase, UseCase };
