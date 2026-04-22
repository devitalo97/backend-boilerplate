interface IRepository<T> {
	create(data: T): Promise<void>;
	update(query: Partial<T>, data: T): Promise<void>;
	delete(query: Partial<T>): Promise<void>;
	findOne(query: Partial<T>): Promise<T | null>;
}

abstract class AbstractRepository<T> implements IRepository<T> {
	abstract create(data: T): Promise<void>;
	abstract update(query: Partial<T>, data: T): Promise<void>;
	abstract delete(query: Partial<T>): Promise<void>;
	abstract findOne(query: Partial<T>): Promise<T | null>;
}

export { AbstractRepository, type IRepository };
