import type { EventInterface } from "@/core/domain/@shared/event.interface.js";

interface IEventDispatcher<Input extends EventInterface<Input>> {
	dispatch(input: Input): Promise<void>;
}

abstract class AbstractEventDispatcher<Input extends EventInterface<Input>>
	implements IEventDispatcher<Input>
{
	abstract dispatch(input: Input): Promise<void>;
}

export { AbstractEventDispatcher, type IEventDispatcher };
