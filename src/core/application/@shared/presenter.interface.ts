interface IPresenter<Input, Output> {
	present(input: Input): Output;
}

abstract class AbstractPresenter<Input, Output>
	implements IPresenter<Input, Output>
{
	abstract present(input: Input): Output;
}

export { AbstractPresenter, type IPresenter };
