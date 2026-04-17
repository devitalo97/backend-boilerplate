interface IQuery<Input, Output> {
	fetch(query?: Input): Promise<Output>;
}

abstract class AbstractQuery<Input, Output> implements IQuery<Input, Output> {
	abstract fetch(query?: Input): Promise<Output>;
}

export { AbstractQuery, type IQuery };
