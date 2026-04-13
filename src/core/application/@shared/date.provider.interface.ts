interface IDateProvider {
	now(): number;
}

abstract class AbstractDateProvider implements IDateProvider {
	abstract now(): number;
}

export { AbstractDateProvider, type IDateProvider };
