interface PersistenceAdapter<T> {
	save<K = T>(data: K): Promise<K>;
	findOne<K = T>(query: K): Promise<K>;
	findMany<K = T>(query?: K): Promise<K[]>;
	update<K = T>(query: K, data: K): Promise<K>;
	delete<K = T>(query: K): Promise<void>;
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

	abstract save<K = T>(data: K): Promise<K>;
	abstract findOne<K = T>(query: K): Promise<K>;
	abstract findMany<K = T>(query?: K): Promise<K[]>;
	abstract update<K = T>(query: K, data: K): Promise<K>;
	abstract delete<K = T>(query: K): Promise<void>;
}

export type {
	AbstractPersistenceAdapter,
	PersistenceAdapter,
	PersistenceConnection,
};
