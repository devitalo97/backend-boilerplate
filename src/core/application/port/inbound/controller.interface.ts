interface Controller<Input, Output> {
	handle(data: Input): Promise<Output>;
}

abstract class AbstractController<Input, Output>
	implements Controller<Input, Output>
{
	abstract handle(data: Input): Promise<Output>;
}

export type { AbstractController, Controller };
