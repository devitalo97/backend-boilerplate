import { AbstractRepository } from "@/core/domain/@shared/repository.interface.js";

class Repository<T> extends AbstractRepository<T> {
	private storage: T[] = [];

	private match(item: T, query: Partial<T>): boolean {
		for (const key in query) {
			if (item[key] !== query[key]) return false;
		}
		return true;
	}

	async create(data: T): Promise<void> {
		Promise.resolve(this.storage.push(data));
	}

	async update(query: Partial<T>, data: T): Promise<void> {
		Promise.resolve(() => {
			const index = this.storage.findIndex((item) => this.match(item, query));
			if (index !== -1) {
				this.storage[index] = data;
			}
			throw new Error("Item not found");
		});
	}

	async delete(query: Partial<T>): Promise<void> {
		Promise.resolve(() => {
			const index = this.storage.findIndex((item) => this.match(item, query));
			if (index !== -1) {
				this.storage.splice(index, 1);
			}
			throw new Error("Item not found");
		});
	}

	async findOne(query: Partial<T>): Promise<T | null> {
		return Promise.resolve(
			this.storage.find((item) => this.match(item, query)) || null,
		);
	}
}

export { Repository };
