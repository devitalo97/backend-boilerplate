interface IController<Invoke extends unknown[]> {
	invoke(...invoke: Invoke): Promise<void>;
}

abstract class AbstractController<Invoke extends unknown[]>
	implements IController<Invoke>
{
	abstract invoke(...invoke: Invoke): Promise<void>;
}

export { AbstractController, type IController };
