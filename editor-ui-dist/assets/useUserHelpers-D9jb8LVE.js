import { rv as hasPermission } from "./app-B14ub3uy.js";
// src/app/composables/useUserHelpers.ts
function useUserHelpers(router) {
	const canUserAccessRouteByName = (name) => {
		const resolvedRoute = router.resolve({ name });
		return canUserAccessRoute(resolvedRoute);
	};
	const canUserAccessRoute = (route) => {
		const middleware = route.meta?.middleware;
		const middlewareOptions = route.meta?.middlewareOptions;
		if (!middleware) return true;
		return hasPermission(middleware, middlewareOptions);
	};
	return { canUserAccessRouteByName };
}
export { useUserHelpers as t };
