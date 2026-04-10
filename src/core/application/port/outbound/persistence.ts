interface PersistenceAdapter<T> {
	save<K = T>(data: T | K): Promise<K>;
	findOne<K = T>(query: Partial<T>): Promise<K>;
	findMany<K = T>(query?: Partial<T>): Promise<K[]>;
	update<K = T>(query: Partial<T>, data: K): Promise<K>;
	delete(query: Partial<T>): Promise<void>;
}

interface PersistenceConnection<Conn> {
	connect(): Promise<void>;
	disconnect(): Promise<void>;
	getConnection(): Conn;
}

abstract class AbstractPersistenceAdapter<T, Conn>
	implements PersistenceAdapter<T>
{
	constructor(protected readonly connection: PersistenceConnection<Conn>) {}

	abstract save<K = T>(data: T | K): Promise<K>;
	abstract findOne<K = T>(query: Partial<T>): Promise<K>;
	abstract findMany<K = T>(query?: Partial<T>): Promise<K[]>;
	abstract update<K = T>(query: Partial<T>, data: K): Promise<K>;
	abstract delete(query: Partial<T>): Promise<void>;
}

export type {
	AbstractPersistenceAdapter,
	PersistenceAdapter,
	PersistenceConnection,
};
