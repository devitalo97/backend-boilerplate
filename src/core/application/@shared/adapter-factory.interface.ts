interface IAdapterFactory<Dependencies, Adapter> {
	setup(dependencies: Dependencies): Adapter;
}

export type { IAdapterFactory };
