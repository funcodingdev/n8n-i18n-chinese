import { qO as ResponseError } from "./app-f9PnIkQ4.js";
// ../../modules/promotions/frontend/src/promotionErrors.ts
/**
* Another operation held the environment's lock, so the server ran nothing. The same request
* can succeed when that operation finishes.
*/
var isLockedError = (error) => error instanceof ResponseError && error.httpStatusCode === 423;
/** The change preview answers 404 when the project has no environment for the direction. */
var isPreviewNotConfigured = (error) => error instanceof ResponseError && error.httpStatusCode === 404;
export { isPreviewNotConfigured as n, isLockedError as t };
