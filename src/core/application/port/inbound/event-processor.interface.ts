import type { EventInterface } from "@/core/event/event.interface.js";

interface EventProcessorInterface<T extends EventInterface<T>> {
	process(data: T): Promise<void>;
}

export abstract class AbstractEventProcessor<T extends EventInterface<T>>
	implements EventProcessorInterface<T>
{
	abstract process(data: T): Promise<void>;
}
