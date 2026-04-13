import { AbstractRepository } from "@/core/domain/@shared/repository.interface.js";

class Repository<T> extends AbstractRepository<T> {
	async create(data: T): Promise<T> {
		throw new Error("Method not implemented.");
	}
	async update(query: Partial<T>, data: T): Promise<T> {
		throw new Error("Method not implemented.");
	}
	async delete(query: Partial<T>): Promise<void> {
		throw new Error("Method not implemented.");
	}
	async findOne(query: Partial<T>): Promise<T | null> {
		throw new Error("Method not implemented.");
	}
	async findMany(query: Partial<T>): Promise<T[]> {
		throw new Error("Method not implemented.");
	}
}

export { Repository };
