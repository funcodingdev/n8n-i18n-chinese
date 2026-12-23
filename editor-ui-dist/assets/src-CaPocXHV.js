import { xP as getExpressionCode } from "./app-B14ub3uy.js";
// ../../@n8n/tournament/src/FunctionEvaluator.ts
var FunctionEvaluator = class {
	constructor(instance) {
		this.instance = instance;
		this._codeCache = {};
	}
	getFunction(expr) {
		if (expr in this._codeCache) return this._codeCache[expr];
		const [code] = this.instance.getExpressionCode(expr);
		const func = new Function("E", code + ";");
		this._codeCache[expr] = func;
		return func;
	}
	evaluate(expr, data) {
		return this.getFunction(expr).call(data, this.instance.errorHandler);
	}
};
// ../../@n8n/tournament/src/index.ts
var DATA_NODE_NAME = "___n8n_data";
var Tournament = class {
	constructor(errorHandler = () => {}, _dataNodeName = DATA_NODE_NAME, Evaluator = FunctionEvaluator, astHooks = {
		before: [],
		after: []
	}) {
		this.errorHandler = errorHandler;
		this._dataNodeName = _dataNodeName;
		this.astHooks = astHooks;
		this.setEvaluator(Evaluator);
	}
	setEvaluator(Evaluator) {
		this.evaluator = new Evaluator(this);
	}
	getExpressionCode(expr) {
		return getExpressionCode(expr, this._dataNodeName, this.astHooks);
	}
	execute(expr, data) {
		if (!expr) return expr;
		return this.evaluator.evaluate(expr, data);
	}
};
export { Tournament };
