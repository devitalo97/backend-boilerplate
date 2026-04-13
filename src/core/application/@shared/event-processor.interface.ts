import type { EventInterface } from "@/core/domain/@shared/event.interface.js";

interface IEventProcessor<Input extends EventInterface<Input>> {
	process(input: Input): Promise<void>;
}

abstract class AbstractEventProcessor<Input extends EventInterface<Input>>
	implements IEventProcessor<Input>
{
	abstract process(input: Input): Promise<void>;
}

export { AbstractEventProcessor, type IEventProcessor };
