import type { EventInterface } from "@/core/event/event.interface.js";

interface EventDispatcherInterface<T extends EventInterface<T>> {
	dispatch(data: T): Promise<void>;
}

export abstract class AbstractEventDispatcher<T extends EventInterface<T>>
	implements EventDispatcherInterface<T>
{
	abstract dispatch(data: T): Promise<void>;
}
