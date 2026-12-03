import type { ISODateString } from "../../common/v1";

/**
 * API key scope, in the form `<resource>:<action>`. Presets: `read` = every `*:read`;
 * `write` = `read` + every `*:write` + `templates:deploy`; `full` = all of them, including the ones without a
 * `read`/`write` suffix (delete, envs, files, credentials).
 * @see https://docs.vertracloud.app/api-reference/introduction#scopes
 */
export type APIApiKeyScope =
	| "apps:read"
	| "apps:write"
	| "apps:delete"
	| "apps:envs"
	| "apps:files"
	| "databases:read"
	| "databases:write"
	| "databases:delete"
	| "databases:credentials"
	| "images:read"
	| "images:write"
	| "images:delete"
	| "snapshots:read"
	| "snapshots:write"
	| "account:read"
	| "account:write"
	| "workspaces:read"
	| "workspaces:write"
	| "workspaces:delete"
	| "workspaces:invites"
	| "blob:read"
	| "blob:write"
	| "billing:read"
	| "billing:write"
	| "templates:read"
	| "templates:write"
	| "templates:deploy"
	| "stacks:read"
	| "stacks:write"
	| "stacks:delete"
	| "redeem:write";

export const APIApiKeyScope = {
	APPS_READ: "apps:read",
	APPS_WRITE: "apps:write",
	APPS_DELETE: "apps:delete",
	APPS_ENVS: "apps:envs",
	APPS_FILES: "apps:files",
	DATABASES_READ: "databases:read",
	DATABASES_WRITE: "databases:write",
	DATABASES_DELETE: "databases:delete",
	DATABASES_CREDENTIALS: "databases:credentials",
	IMAGES_READ: "images:read",
	IMAGES_WRITE: "images:write",
	IMAGES_DELETE: "images:delete",
	SNAPSHOTS_READ: "snapshots:read",
	SNAPSHOTS_WRITE: "snapshots:write",
	ACCOUNT_READ: "account:read",
	ACCOUNT_WRITE: "account:write",
	WORKSPACES_READ: "workspaces:read",
	WORKSPACES_WRITE: "workspaces:write",
	WORKSPACES_DELETE: "workspaces:delete",
	WORKSPACES_INVITES: "workspaces:invites",
	BLOB_READ: "blob:read",
	BLOB_WRITE: "blob:write",
	BILLING_READ: "billing:read",
	BILLING_WRITE: "billing:write",
	TEMPLATES_READ: "templates:read",
	TEMPLATES_WRITE: "templates:write",
	TEMPLATES_DEPLOY: "templates:deploy",
	STACKS_READ: "stacks:read",
	STACKS_WRITE: "stacks:write",
	STACKS_DELETE: "stacks:delete",
	REDEEM_WRITE: "redeem:write",
} as const satisfies Record<string, APIApiKeyScope>;

export type APIApiKeyPreset = "read" | "write" | "full";
export const APIApiKeyPreset = { Read: "read", Write: "write", Full: "full" } as const;

export type APIApiKeyRouteMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface APIApiKeyRoute {
	method: APIApiKeyRouteMethod;
	/** Full route pattern with `:param` placeholders (`/v1/apps/:id/files`). Matched exactly, no regex. */
	path: string;
}

export interface APIApiKeyScopeEntry {
	/** Display group the scope belongs to. */
	group: "apps" | "databases" | "images" | "snapshots" | "account" | "workspaces" | "billing" | "blob" | "templates" | "stacks";
	routes: APIApiKeyRoute[];
}

/**
 * Closed catalog of the routes an API key can reach, per scope. A key without the route's scope
 * gets 403 `API_KEY_SCOPE_DENIED`; a route that is not listed here always returns 403 to an API key.
 *
 * Intentionally left out (dashboard session only): key management, creating workspace invites
 * (an invite would outlive the key's revocation), revoking sessions, plan downgrade, and the
 * database **Data** tab (`/v1/databases/:id/data/*`).
 *
 * The rollback `POST` with `restore_environment: true` also requires `apps:envs` for an API key;
 * without it the request returns 403 `API_KEY_SCOPE_DENIED`.
 *
 * `PATCH /v1/apps/:id/config` stays under `apps:write`, but when the body changes what the application
 * runs (`start_command`, `build_command` or `main_file` with a value different from the current one) an
 * API key also needs `apps:files`; without it the request returns 403 `API_KEY_SCOPE_DENIED`. Changing
 * the name, memory, runtime or deploy settings only needs `apps:write`.
 *
 * Downloading the whole application has no route of its own: take a snapshot (`POST /v1/users/:id/snapshots`,
 * `snapshots:write`) and download it (`GET /v1/users/:id/snapshots/:snapshot_id/download`, `snapshots:read`).
 */
export const API_KEY_SCOPES: Record<APIApiKeyScope, APIApiKeyScopeEntry> = {
	"apps:read": {
		group: "apps",
		routes: [
			{ method: "GET", path: "/v1/apps/runtimes" },
			{ method: "GET", path: "/v1/apps/status" },
			{ method: "GET", path: "/v1/apps/:id" },
			{ method: "GET", path: "/v1/apps/:id/status" },
			{ method: "GET", path: "/v1/apps/:id/realtime" },
			{ method: "GET", path: "/v1/apps/:id/metrics" },
			{ method: "GET", path: "/v1/apps/:id/analytics" },
			{ method: "GET", path: "/v1/apps/:id/analytics/errors" },
			{ method: "GET", path: "/v1/apps/:id/analytics/performance" },
			{ method: "GET", path: "/v1/apps/:id/analytics/requests" },
			{ method: "GET", path: "/v1/apps/:id/logs" },
			{ method: "GET", path: "/v1/apps/:id/deploys" },
			{ method: "GET", path: "/v1/apps/:id/deploys/webhook" },
			{ method: "GET", path: "/v1/apps/:id/releases" },
			{ method: "GET", path: "/v1/apps/:id/releases/:release_id/log" },
			{ method: "GET", path: "/v1/apps/:id/moves" },
			{ method: "GET", path: "/v1/apps/:id/moves/:move_id" },
			{ method: "GET", path: "/v1/apps/:id/domains" },
			{ method: "GET", path: "/v1/apps/:id/domains/:domain_id/dns" },
		],
	},
	"apps:write": {
		group: "apps",
		routes: [
			{ method: "POST", path: "/v1/apps" },
			{ method: "POST", path: "/v1/apps/image" },
			{ method: "POST", path: "/v1/apps/:id/start" },
			{ method: "POST", path: "/v1/apps/:id/stop" },
			{ method: "POST", path: "/v1/apps/:id/restart" },
			{ method: "PATCH", path: "/v1/apps/:id/config" },
			{ method: "POST", path: "/v1/apps/:id/deploys/webhook" },
			{ method: "DELETE", path: "/v1/apps/:id/deploys/webhook" },
			{ method: "POST", path: "/v1/apps/:id/domains" },
			{ method: "PATCH", path: "/v1/apps/:id/domains/:domain_id" },
			{ method: "DELETE", path: "/v1/apps/:id/domains/:domain_id" },
			{ method: "POST", path: "/v1/apps/:id/domains/:domain_id/connect" },
			{ method: "POST", path: "/v1/apps/:id/network/purge-cache" },
			{ method: "PATCH", path: "/v1/apps/:id/network/subdomain" },
			{ method: "POST", path: "/v1/apps/:id/network/publish" },
			{ method: "DELETE", path: "/v1/apps/:id/network/publish" },
			{ method: "POST", path: "/v1/apps/:id/releases/:release_id/rollback" },
			{ method: "POST", path: "/v1/apps/:id/template/detach" },
		],
	},
	"apps:delete": { group: "apps", routes: [{ method: "DELETE", path: "/v1/apps/:id" }] },
	"apps:envs": {
		group: "apps",
		routes: [
			{ method: "GET", path: "/v1/apps/:id/envs" },
			{ method: "POST", path: "/v1/apps/:id/envs" },
			{ method: "DELETE", path: "/v1/apps/:id/envs/:envId" },
			{ method: "GET", path: "/v1/apps/:id/releases/:release_id/rollback" },
		],
	},
	/** Read and change the application's code. Downloading the whole application is a snapshot: `snapshots:write` to take it and `snapshots:read` to download it. */
	"apps:files": {
		group: "apps",
		routes: [
			{ method: "GET", path: "/v1/apps/:id/files" },
			{ method: "GET", path: "/v1/apps/:id/files/tree" },
			{ method: "GET", path: "/v1/apps/:id/files/content" },
			{ method: "PUT", path: "/v1/apps/:id/files" },
			{ method: "PATCH", path: "/v1/apps/:id/files" },
			{ method: "DELETE", path: "/v1/apps/:id/files" },
			{ method: "POST", path: "/v1/apps/:id/files/upload" },
		],
	},
	"databases:read": {
		group: "databases",
		routes: [
			{ method: "GET", path: "/v1/databases/status" },
			{ method: "GET", path: "/v1/databases/versions" },
			{ method: "GET", path: "/v1/databases/:id" },
			{ method: "GET", path: "/v1/databases/:id/status" },
			{ method: "GET", path: "/v1/databases/:id/metrics" },
			{ method: "GET", path: "/v1/databases/:id/moves" },
			{ method: "GET", path: "/v1/databases/:id/moves/:move_id" },
		],
	},
	"databases:write": {
		group: "databases",
		routes: [
			{ method: "POST", path: "/v1/databases" },
			{ method: "PUT", path: "/v1/databases/:id" },
			{ method: "POST", path: "/v1/databases/:id/start" },
			{ method: "POST", path: "/v1/databases/:id/stop" },
		],
	},
	/** Delete a database or reset its data (`POST /v1/databases/:id/reset` erases every table). Only in the `full` preset. */
	"databases:delete": {
		group: "databases",
		routes: [
			{ method: "DELETE", path: "/v1/databases/:id" },
			{ method: "POST", path: "/v1/databases/:id/reset" },
		],
	},
	"databases:credentials": {
		group: "databases",
		routes: [
			{ method: "GET", path: "/v1/databases/:id/credentials/certificate" },
			{ method: "POST", path: "/v1/databases/:id/credentials/certificate/reset" },
			{ method: "POST", path: "/v1/databases/:id/credentials/reset" },
		],
	},
	/** Custom Docker images. `POST /v1/apps/image` (create an app from an image) is under `apps:write`. */
	"images:read": {
		group: "images",
		routes: [
			{ method: "GET", path: "/v1/images" },
			{ method: "GET", path: "/v1/images/:image_id" },
			{ method: "GET", path: "/v1/images/:image_id/versions" },
			{ method: "GET", path: "/v1/images/:image_id/logs" },
			{ method: "GET", path: "/v1/images/:image_id/context" },
			{ method: "POST", path: "/v1/images/check" },
		],
	},
	"images:write": {
		group: "images",
		routes: [
			{ method: "POST", path: "/v1/images" },
			{ method: "POST", path: "/v1/images/uploads" },
			{ method: "PUT", path: "/v1/images/:image_id" },
			{ method: "POST", path: "/v1/images/:image_id/rebuild" },
			{ method: "PATCH", path: "/v1/images/:image_id" },
			{ method: "PUT", path: "/v1/images/:image_id/github" },
			{ method: "DELETE", path: "/v1/images/:image_id/github" },
		],
	},
	/**
	 * Delete a custom image. Only in the `full` preset, like `apps:delete`. Deleting an image that has
	 * applications also deletes them, so an API key needs `apps:delete` as well in that case.
	 */
	"images:delete": { group: "images", routes: [{ method: "DELETE", path: "/v1/images/:image_id" }] },
	"snapshots:read": {
		group: "snapshots",
		routes: [
			{ method: "GET", path: "/v1/users/snapshots" },
			{ method: "GET", path: "/v1/users/:id/snapshots" },
			{ method: "GET", path: "/v1/users/:id/snapshots/:snapshot_id/download" },
			{ method: "GET", path: "/v1/users/:id/snapshots/jobs" },
			{ method: "GET", path: "/v1/users/:id/snapshots/jobs/:job_id" },
		],
	},
	"snapshots:write": {
		group: "snapshots",
		routes: [
			{ method: "POST", path: "/v1/users/:id/snapshots" },
			{ method: "POST", path: "/v1/users/:id/snapshots/:snapshot_id/restore" },
		],
	},
	"account:read": {
		group: "account",
		routes: [
			{ method: "GET", path: "/v1/users/me" },
			{ method: "GET", path: "/v1/users/me/sessions" },
		],
	},
	"account:write": {
		group: "account",
		routes: [
			{ method: "PATCH", path: "/v1/users/me" },
			{ method: "POST", path: "/v1/users/me/folders" },
			{ method: "PATCH", path: "/v1/users/me/folders/:folder_id" },
			{ method: "DELETE", path: "/v1/users/me/folders/:folder_id" },
			{ method: "PUT", path: "/v1/users/me/folders/:folder_id/resources/:resource_type/:resource_id" },
			{ method: "DELETE", path: "/v1/users/me/folders/:folder_id/resources/:resource_type/:resource_id" },
			{ method: "PUT", path: "/v1/users/me/favorites/:resource_type/:resource_id" },
			{ method: "DELETE", path: "/v1/users/me/favorites/:resource_type/:resource_id" },
		],
	},
	"workspaces:read": {
		group: "workspaces",
		routes: [
			{ method: "GET", path: "/v1/workspaces" },
			{ method: "GET", path: "/v1/workspaces/:id" },
			{ method: "GET", path: "/v1/workspaces/:id/members" },
			{ method: "GET", path: "/v1/workspaces/:id/roles" },
			{ method: "GET", path: "/v1/workspaces/:id/action-requests" },
		],
	},
	"workspaces:write": {
		group: "workspaces",
		routes: [
			{ method: "POST", path: "/v1/workspaces" },
			{ method: "PUT", path: "/v1/workspaces/:id" },
			{ method: "PUT", path: "/v1/workspaces/:id/members/:user_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/members/:user_id" },
			{ method: "POST", path: "/v1/workspaces/:id/roles" },
			{ method: "PUT", path: "/v1/workspaces/:id/roles/:role_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/roles/:role_id" },
			{ method: "POST", path: "/v1/workspaces/:id/apps/:app_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/apps/:app_id" },
			{ method: "POST", path: "/v1/workspaces/:id/databases/:db_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/databases/:db_id" },
			{ method: "POST", path: "/v1/workspaces/:id/templates/:template_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/templates/:template_id" },
			{ method: "POST", path: "/v1/workspaces/:id/stacks/:stack_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/stacks/:stack_id" },
			{ method: "POST", path: "/v1/workspaces/:id/folders" },
			{ method: "PATCH", path: "/v1/workspaces/:id/folders/:folder_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/folders/:folder_id" },
			{ method: "PUT", path: "/v1/workspaces/:id/folders/:folder_id/resources/:resource_type/:resource_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/folders/:folder_id/resources/:resource_type/:resource_id" },
			{ method: "PUT", path: "/v1/workspaces/:id/favorites/:resource_type/:resource_id" },
			{ method: "DELETE", path: "/v1/workspaces/:id/favorites/:resource_type/:resource_id" },
			{ method: "POST", path: "/v1/workspaces/:id/action-requests" },
		],
	},
	/**
	 * Intentionally left out (dashboard session only): creating invites (a leaked key could grant
	 * access that outlives its revocation), transferring ownership, approving/rejecting action
	 * requests (approval is a human decision) and exporting activities.
	 */
	/** Delete a workspace (soft delete). Only in the `full` preset, like `apps:delete`. */
	"workspaces:delete": {
		group: "workspaces",
		routes: [{ method: "DELETE", path: "/v1/workspaces/:id" }],
	},
	/** List and revoke workspace invites; view, accept and decline your own invite by token. Only in the `full` preset. */
	"workspaces:invites": {
		group: "workspaces",
		routes: [
			{ method: "GET", path: "/v1/workspaces/:id/invites" },
			{ method: "DELETE", path: "/v1/workspaces/:id/invites/:invite_id" },
			{ method: "GET", path: "/v1/workspaces/invites/:token" },
			{ method: "POST", path: "/v1/workspaces/invites/:token/accept" },
			{ method: "POST", path: "/v1/workspaces/invites/:token/decline" },
		],
	},
	/** Blob Storage (`blob.vertracloud.app`). Upload tokens (`vcup_`) are a separate credential, not a scope. */
	"blob:read": {
		group: "blob",
		routes: [
			{ method: "GET", path: "/v1/blob/objects" },
			{ method: "GET", path: "/v1/blob/objects/:object_id" },
			{ method: "GET", path: "/v1/blob/objects/:object_id/download" },
			{ method: "GET", path: "/v1/blob/shares" },
			{ method: "GET", path: "/v1/blob/rules" },
			{ method: "GET", path: "/v1/blob/stats" },
			{ method: "GET", path: "/v1/blob/s3/credentials" },
			{ method: "GET", path: "/v1/blob/domains" },
		],
	},
	"blob:write": {
		group: "blob",
		routes: [
			{ method: "POST", path: "/v1/blob/objects" },
			{ method: "PATCH", path: "/v1/blob/objects" },
			{ method: "PATCH", path: "/v1/blob/objects/:object_id" },
			{ method: "POST", path: "/v1/blob/objects/copy" },
			{ method: "DELETE", path: "/v1/blob/objects" },
			{ method: "DELETE", path: "/v1/blob/objects/:object_id" },
			{ method: "POST", path: "/v1/blob/uploads" },
			{ method: "GET", path: "/v1/blob/uploads" },
			{ method: "GET", path: "/v1/blob/uploads/:upload_id" },
			{ method: "POST", path: "/v1/blob/uploads/:upload_id/parts" },
			{ method: "POST", path: "/v1/blob/uploads/:upload_id/complete" },
			{ method: "DELETE", path: "/v1/blob/uploads/:upload_id" },
			{ method: "POST", path: "/v1/blob/shares" },
			{ method: "DELETE", path: "/v1/blob/shares/:share_id" },
			{ method: "PUT", path: "/v1/blob/rules" },
			{ method: "PUT", path: "/v1/blob/rules/:prefix" },
			{ method: "DELETE", path: "/v1/blob/rules/:prefix" },
			{ method: "POST", path: "/v1/blob/upload-tokens" },
			{ method: "POST", path: "/v1/blob/domains" },
			{ method: "POST", path: "/v1/blob/domains/:domain_id/verify" },
			{ method: "PATCH", path: "/v1/blob/domains/:domain_id" },
			{ method: "DELETE", path: "/v1/blob/domains/:domain_id" },
		],
	},
	"billing:read": {
		group: "billing",
		routes: [
			{ method: "GET", path: "/v1/orders" },
			{ method: "GET", path: "/v1/orders/:orderId/status" },
			{ method: "GET", path: "/v1/users/me/billing" },
			{ method: "POST", path: "/v1/orders/quote" },
		],
	},
	/**
	 * Creates a plan order and generates the PIX charge; the payment itself is made by a person in their banking app.
	 * Also saves the billing details (name, address, CPF/CNPJ) an order needs.
	 */
	"billing:write": {
		group: "billing",
		routes: [
			{ method: "POST", path: "/v1/orders" },
			{ method: "POST", path: "/v1/orders/:orderId/initiate/pix" },
			{ method: "PUT", path: "/v1/users/me/billing" },
		],
	},
	/**
	 * Templates: browse the catalog and your own templates, validate a manifest, read share links and read what an update would do.
	 * The public catalog and the share link preview also work without a key; with one they need this scope.
	 */
	"templates:read": {
		group: "templates",
		routes: [
			{ method: "GET", path: "/v1/templates" },
			{ method: "GET", path: "/v1/templates/categories" },
			{ method: "GET", path: "/v1/templates/:template_id" },
			{ method: "GET", path: "/v1/templates/:template_id/versions" },
			{ method: "POST", path: "/v1/templates/validate" },
			{ method: "GET", path: "/v1/templates/:template_id/share-links" },
			{ method: "GET", path: "/v1/share/templates/:token" },
			{ method: "GET", path: "/v1/apps/:id/template/update" },
			{ method: "GET", path: "/v1/stacks/:stack_id/template/update" },
		],
	},
	/** Create and manage your private templates and their share links, and report a template. */
	"templates:write": {
		group: "templates",
		routes: [
			{ method: "POST", path: "/v1/templates" },
			{ method: "POST", path: "/v1/templates/from-app/:app_id" },
			{ method: "GET", path: "/v1/templates/from-app/:app_id/draft" },
			{ method: "POST", path: "/v1/templates/from-stack/:stack_id" },
			{ method: "GET", path: "/v1/templates/from-stack/:stack_id/draft" },
			{ method: "PATCH", path: "/v1/templates/:template_id" },
			{ method: "DELETE", path: "/v1/templates/:template_id" },
			{ method: "PUT", path: "/v1/templates/:template_id/github" },
			{ method: "DELETE", path: "/v1/templates/:template_id/github" },
			{ method: "POST", path: "/v1/templates/:template_id/versions" },
			{ method: "POST", path: "/v1/templates/:template_id/share-links" },
			{ method: "DELETE", path: "/v1/templates/:template_id/share-links/:link_id" },
			{ method: "POST", path: "/v1/share/templates/:token/copy" },
			{ method: "POST", path: "/v1/share/templates/:token/report" },
			{ method: "POST", path: "/v1/apps/:id/template/report" },
		],
	},
	/**
	 * Use a template: creates the applications, databases and stack it describes, and updates them to newer versions. Included in the
	 * `write` preset. The deploy job and its progress stream are read with this scope too.
	 */
	"templates:deploy": {
		group: "templates",
		routes: [
			{ method: "POST", path: "/v1/templates/:template_id/deploy" },
			{ method: "POST", path: "/v1/share/templates/:token/deploy" },
			{ method: "GET", path: "/v1/template-deploys/:deploy_id" },
			{ method: "GET", path: "/v1/template-deploys/:deploy_id/events" },
			{ method: "POST", path: "/v1/apps/:id/template/update" },
			{ method: "POST", path: "/v1/stacks/:stack_id/template/update" },
		],
	},
	"stacks:read": {
		group: "stacks",
		routes: [
			{ method: "GET", path: "/v1/stacks" },
			{ method: "GET", path: "/v1/stacks/:stack_id" },
			{ method: "GET", path: "/v1/stacks/:stack_id/bindings" },
			{ method: "GET", path: "/v1/stacks/:stack_id/connection" },
			{ method: "GET", path: "/v1/stacks/:stack_id/snapshots" },
		],
	},
	/**
	 * Create and change stacks, their members and connections, take and restore stack snapshots. Adding a database or a Blob folder to a
	 * stack creates it and counts against the plan.
	 */
	"stacks:write": {
		group: "stacks",
		routes: [
			{ method: "POST", path: "/v1/stacks" },
			{ method: "POST", path: "/v1/stacks/transform" },
			{ method: "PATCH", path: "/v1/stacks/:stack_id" },
			{ method: "POST", path: "/v1/stacks/:stack_id/members" },
			{ method: "DELETE", path: "/v1/stacks/:stack_id/members/:resource_type/:resource_id" },
			{ method: "POST", path: "/v1/stacks/:stack_id/bindings" },
			{ method: "PATCH", path: "/v1/stacks/:stack_id/bindings/:binding_id" },
			{ method: "DELETE", path: "/v1/stacks/:stack_id/bindings/:binding_id" },
			{ method: "POST", path: "/v1/stacks/:stack_id/network-mode" },
			{ method: "POST", path: "/v1/stacks/:stack_id/databases" },
			{ method: "POST", path: "/v1/stacks/:stack_id/blob" },
			{ method: "POST", path: "/v1/apps/:id/stack/databases" },
			{ method: "POST", path: "/v1/stacks/:stack_id/snapshots" },
			{ method: "POST", path: "/v1/stacks/:stack_id/snapshots/:snapshot_id/restore" },
			{ method: "POST", path: "/v1/stacks/:stack_id/template/detach" },
		],
	},
	/**
	 * Delete a stack. Only in the `full` preset, like `apps:delete`. With `mode: "delete_all"` an API key also needs `apps:delete` and
	 * `databases:delete`, and `blob:write` when the Blob files are deleted (`blob: "delete"`).
	 */
	"stacks:delete": { group: "stacks", routes: [{ method: "DELETE", path: "/v1/stacks/:stack_id" }] },
	"redeem:write": { group: "billing", routes: [{ method: "POST", path: "/v1/redeem/:code" }] },
};

export const API_KEY_SCOPE_LIST = Object.keys(API_KEY_SCOPES) as APIApiKeyScope[];

/** Scopes selected by a preset. `full` is the whole catalog. */
export function apiKeyPresetScopes(preset: APIApiKeyPreset): APIApiKeyScope[] {
	if (preset === "full") return API_KEY_SCOPE_LIST;
	return API_KEY_SCOPE_LIST.filter((s) => s.endsWith(":read") || (preset === "write" && (s.endsWith(":write") || s === "templates:deploy")));
}

/** Maximum keys per account, entries in `allowed_ips`, and key name length. */
export const API_KEY_MAX_PER_USER = 10;
export const API_KEY_MAX_ALLOWED_IPS = 20;
export const API_KEY_NAME_MAX_LENGTH = 40;

/**
 * An API key as listed. The secret is returned only ONCE, in `APIApiKeyCreated`.
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/api-keys/list
 */
export interface APIApiKeyManager {
	type: "stack";
	/** Id of the stack the key was created for. */
	id: string;
}

export interface APIApiKey {
	id: string;
	name: string;
	/** Public start of the key (`vc_live_a1b2c3d4`; older keys: 8 hex characters). */
	prefix: string;
	/** Last 4 characters; `null` for keys generated before the `vc_live_` format. */
	last4: string | null;
	scopes: APIApiKeyScope[];
	/** Allowed IPs/CIDRs. Empty list = any IP. */
	allowed_ips: string[];
	/**
	 * Blob folder the key is restricted to (ends in `/`); `null` = the whole Blob. A restricted key only works with the `blob:*`
	 * scopes, can only reach objects under the folder and is refused account-level Blob operations (rules, domains, statistics)
	 * with `BLOB_PREFIX_DENIED`. The S3 credentials derived from the key inherit the restriction.
	 */
	blob_prefix?: string | null;
	/**
	 * Set when the platform created the key for a stack. Such a key cannot be edited, rotated or revoked by hand: it is revoked
	 * when the stack is dissolved or deleted. `null` for keys you created.
	 */
	managed_by?: APIApiKeyManager | null;
	created_at: ISODateString;
	last_used_at: ISODateString | null;
}

export interface APIApiKeyCreated extends APIApiKey {
	/** The full secret. Shown once; it cannot be recovered. */
	api_key: string;
}
