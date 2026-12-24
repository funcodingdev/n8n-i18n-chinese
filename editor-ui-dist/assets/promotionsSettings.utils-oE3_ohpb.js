import { FA as promotionProviderTypeCapabilities } from "./app-f9PnIkQ4.js";
// ../../modules/promotions/frontend/src/promotionsSettings.utils.ts
var promotionProviderIcon = {
	git: "git-branch",
	gitlab: "gitlab"
};
var promotionDirectionIcon = {
	apply: "arrow-down",
	promote: "arrow-up"
};
var promotionEnvironmentBranch = (environment) => environment.direction === "apply" ? environment.settings.branchName : environment.settings.baseBranchName;
/** The part of a remote that tells repositories apart. SCP-style remotes are not URLs. */
var promotionRepositoryLabel = (remote) => {
	if (remote.repositoryPath) return remote.repositoryPath;
	let path;
	try {
		path = new URL(remote.remoteUrl).pathname;
	} catch {
		path = remote.remoteUrl.slice(remote.remoteUrl.indexOf(":") + 1);
	}
	return path.replace(/^\/+/, "").replace(/\.git$/, "") || remote.remoteUrl;
};
var decodedPath = (pathname) => {
	try {
		return decodeURIComponent(pathname);
	} catch {
		return pathname;
	}
};
/**
* Flags values that are clearly a repository address, not a GitLab server address.
* Self-managed GitLab can live under a path, so a path alone is not enough.
*/
var isLikelyRepositoryUrl = (value) => {
	const trimmed = value.trim();
	if (/^(git@|ssh:\/\/)/i.test(trimmed)) return true;
	let url;
	try {
		url = new URL(trimmed);
	} catch {
		return false;
	}
	const path = decodedPath(url.pathname).replace(/\/+$/, "").toLowerCase();
	if (path.endsWith(".git") || path.includes("/-/")) return true;
	return url.hostname.toLowerCase() === "gitlab.com" && path !== "";
};
var promotionEnvironmentDirectionFields = (direction, branch, createBranchOnPromotion) => direction === "apply" ? {
	direction,
	settings: {
		schemaVersion: 1,
		branchName: branch
	}
} : {
	direction,
	settings: {
		schemaVersion: 1,
		baseBranchName: branch,
		createBranchOnPromotion
	}
};
var isSamePromotionHostUrl = (current, next) => {
	try {
		return new URL(current).href.replace(/\/$/, "") === new URL(next).href.replace(/\/$/, "");
	} catch {
		return false;
	}
};
var emptyProviderForm = (type = "git") => ({
	name: "",
	type,
	baseUrl: "",
	authType: promotionProviderTypeCapabilities[type].authTypes[0],
	keyType: "ed25519",
	username: "",
	password: "",
	regenerateKey: false
});
var providerFormFrom = (provider) => ({
	...emptyProviderForm(),
	name: provider.name,
	type: provider.type,
	baseUrl: "baseUrl" in provider.config ? provider.config.baseUrl : "",
	authType: provider.authType,
	keyType: "keyType" in provider.config ? provider.config.keyType : "ed25519"
});
var buildProviderCreatePayload = (form) => ({
	name: form.name.trim(),
	type: form.type,
	...promotionProviderTypeCapabilities[form.type].hasHostApi && { config: {
		schemaVersion: 1,
		baseUrl: form.baseUrl.trim()
	} },
	auth: form.authType === "ssh-key" ? {
		authType: "ssh-key",
		keyType: form.keyType
	} : {
		authType: "token",
		...form.type === "git" && { username: form.username.trim() },
		password: form.password
	}
});
/** If credentials are absent, the API keeps them. SSH rotation keeps the key type. */
var buildProviderUpdatePayload = (form, current) => {
	const payload = {};
	const name = form.name.trim();
	if (name !== current.name) payload.name = name;
	if ("baseUrl" in current.config && !isSamePromotionHostUrl(current.config.baseUrl, form.baseUrl)) payload.config = {
		schemaVersion: 1,
		baseUrl: form.baseUrl.trim()
	};
	const username = form.username.trim();
	if (form.authType === "ssh-key" && form.regenerateKey) payload.auth = { authType: "ssh-key" };
	else if (form.authType === "token" && form.password && (current.type !== "git" || username)) payload.auth = {
		authType: "token",
		...current.type === "git" && { username },
		password: form.password
	};
	return payload;
};
export { isSamePromotionHostUrl as a, promotionEnvironmentDirectionFields as c, providerFormFrom as d, isLikelyRepositoryUrl as i, promotionProviderIcon as l, buildProviderUpdatePayload as n, promotionDirectionIcon as o, emptyProviderForm as r, promotionEnvironmentBranch as s, buildProviderCreatePayload as t, promotionRepositoryLabel as u };
