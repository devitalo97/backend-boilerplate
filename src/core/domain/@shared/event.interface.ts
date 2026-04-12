interface EventInterface<T> {
	timestamp: Date;
	name: string;
	data: T;
}

export type { EventInterface };
