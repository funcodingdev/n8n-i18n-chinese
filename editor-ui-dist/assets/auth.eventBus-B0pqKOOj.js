import { aL as createEventBus } from "./app-CZfoQdN6.js";
// src/features/core/auth/auth.eventBus.ts
var confirmPasswordEventBus = createEventBus();
var mfaEventBus = createEventBus();
/**
* Event bus for transmitting the MFA code from a modal back to the view
*/
var promptMfaCodeBus = createEventBus();
export { mfaEventBus as n, promptMfaCodeBus as r, confirmPasswordEventBus as t };
