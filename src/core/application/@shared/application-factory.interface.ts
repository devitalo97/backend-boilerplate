interface IApplicationFactory<Dependencies, Application> {
	setup(dependencies: Dependencies): Application;
}

export type { IApplicationFactory };
