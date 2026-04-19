type Path = (string | number | symbol)[];

type Issue = {
	message: string;
	path?: Path;
	[key: string]: unknown;
};

type Detail = {
	code?: string;
	component?: string;
	issues?: Issue[];
};

interface ICustomError extends Error {
	readonly code: string | undefined;
	readonly component: string | undefined;
	readonly issues: Issue[] | undefined;
}

class CustomError extends Error implements ICustomError {
	public readonly code: string | undefined;
	public readonly component: string | undefined;
	public readonly issues: Issue[] | undefined;

	constructor(message: string, detail?: Detail) {
		super(message);
		this.code = detail?.code;
		this.component = detail?.component;
		this.issues = detail?.issues;
	}
}

export {
	CustomError,
	type Detail as ErrorDetail,
	type ICustomError,
	type Issue as ErrorIssue,
	type Path as ErrorPath,
};
