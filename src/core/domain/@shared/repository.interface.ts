interface IRepository<T> {
	create(data: T): Promise<T>;
	findOne(query: Partial<T>): Promise<T | null>;
	findMany(query?: Partial<T>): Promise<T[]>;
	update(query: Partial<T>, data: T): Promise<T>;
	delete(query: Partial<T>): Promise<void>;
}

abstract class AbstractRepository<T> implements IRepository<T> {
	abstract create(data: T): Promise<T>;
	abstract findOne(query: Partial<T>): Promise<T | null>;
	abstract findMany(query?: Partial<T>): Promise<T[]>;
	abstract update(query: Partial<T>, data: T): Promise<T>;
	abstract delete(query: Partial<T>): Promise<void>;
}

export { AbstractRepository, type IRepository };
