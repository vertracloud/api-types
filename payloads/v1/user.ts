import type { ISODateString, PlanName } from "../../v1";
import type { APIApplication, APIDatabase, APIWorkspaceResourceOrganization } from "./index";

/**
 * Dashboard and e-mail language of the account.
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/me
 */
export type UserLanguage = "pt-br" | "en-us" | "es-es";
export const UserLanguage = {
	PT_BR: "pt-br",
	EN_US: "en-us",
	ES_ES: "es-es",
} as const;

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/me
 */
export interface APIUser {
	id: string;
	name: string;
	email: string;
	language: UserLanguage;
	/** Receives the workspace invite e-mail. When off, invites to this account can still be created, but no e-mail is sent. */
	workspace_invites_enabled: boolean;
	/** Receives promotional e-mails (offers and product announcements). Account notices are always sent. */
	marketing_emails_enabled: boolean;
	created_at: ISODateString;
	updated_at: ISODateString;
}

export interface APIUserConnection {
	provider: string;
	username: string;
	created_at: ISODateString;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/me
 */
export interface APIUserInfoResponse extends APIUser {
	/** `null` when the account has no plan. An expired plan in its grace period is still present, with `status: "grace"`. */
	plan: APIUserPlan | null;
	applications: APIApplication[];
	databases: APIDatabase[];
	connections: APIUserConnection[];
	/** Saved resource organization (folders, favorites) of this account. */
	resource_organization: APIWorkspaceResourceOrganization;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/me
 */
export interface APIUserPlanMemory {
	limit: number;
	used: number;
}

/**
 * Where the account's plan is in its life.
 * - `active`: the plan is valid until `expires_at`.
 * - `grace`: the plan expired and was not renewed. While it lasts the applications and databases stay stopped but
 *   nothing is deleted, and the account is read-only (see `PLAN_IN_GRACE`). Paying any plan in this window activates
 *   it again from the payment. `grace_until` (72 hours after the expiry) is the earliest moment the account can lose
 *   the plan, not a fixed deadline: the plan may stay in `grace` after it while a payment started before it is still
 *   pending. Once that is settled with no payment, the account has no plan (`plan: null`).
 * New values may appear.
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/me
 */
export type UserPlanStatus = "active" | "grace";
export const UserPlanStatus = {
	ACTIVE: "active",
	GRACE: "grace",
} as const;

/**
 * Plan of the account. While `status` is `"grace"` the plan is still present (never `null`): `name` is the plan that
 * expired, `expires_at` is a past date and `grace_until` is the earliest moment the account can lose the plan.
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/me
 */
export interface APIUserPlan {
	name: PlanName;
	/** `active`, or `grace` after the expiry (see {@link UserPlanStatus}). */
	status: UserPlanStatus;
	/** End of the paid period. In `grace` it is already in the past. */
	expires_at: ISODateString;
	/** Not before this moment (ISO 8601) does the account lose the plan; it can stay in `grace` after it while a payment started before it is pending. `null` unless `status` is `"grace"`. */
	grace_until: ISODateString | null;
	duration: number;
	memory: APIUserPlanMemory;
}

/** The `details` of the `PLAN_BELOW_USAGE` error (HTTP 400). */
export interface APIPlanBelowUsageDetails {
	/** Memory reserved by every application and database of the account, running or not. */
	used_memory_mb: number;
	plan_memory_mb: number;
}

/** The `details` of the `PLAN_IN_GRACE` error (HTTP 403). */
export interface APIPlanInGraceDetails {
	/** Not before this moment (ISO 8601) does the account lose the plan; paying any plan while in grace activates the account again. The grace can last past it while a payment started before it is still pending. */
	grace_until: ISODateString;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/sessions
 */
export interface APIUserSession {
	id: string;
	user_id: string;
	provider: string;
	ip_address: string | null;
	location: string | null;
	device: string | null;
	expires_at: ISODateString;
	created_at: ISODateString;
	updated_at: ISODateString;
	is_current: boolean;
}

/**
 * Legacy response of `POST /me/generate-api-key` (CLI). Prefer `/me/api-keys`.
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/api-keys/create
 */
export interface APIUserApiKey {
	api_key: string;
}

/**
 * A request made to the API with one of the user's keys. Dashboard only
 * (`GET /v1/users/me/api-key/requests` rejects API key authentication). Kept for 30 days.
 * @see https://docs.vertracloud.app/api-reference/endpoint/users/api-key-requests
 */
export interface APIUserApiKeyRequestEvent {
	id: string;
	/** Public prefix of the key used; `null` if the key has been deleted. */
	api_key_prefix: string | null;
	api_key_id: string | null;
	method: string;
	/** Route pattern (`/v1/apps/:id`). */
	route: string;
	/** Concrete path, without the query string. */
	path: string | null;
	ip: string | null;
	user_agent: string | null;
	status: number;
	duration_ms: number;
	bytes_in: number | null;
	bytes_out: number | null;
	error_code: string | null;
	/** Request/response body, only for routes that carry no secrets (lifecycle, config, snapshots, network); JSON ≤ 4 KB with secrets redacted. `null` for every other route. */
	request_body: string | null;
	response_body: string | null;
	occurred_at: ISODateString;
}

/**
 * High-impact actions that a dashboard session confirms with a code sent by e-mail. Dashboard session only: requests made with an
 * API key never need a code. Ask for the code with `POST /v1/users/me/action-codes`, then send it in the `X-Action-Code` header of
 * the protected route. A code is valid once, for 10 minutes, for one action and one target.
 *
 * - `link_provider`: start linking a sign-in provider (`GET /v1/auth/{google,github,discord}/link`). Target: the provider. For GitHub
 *   the code is only asked while the account has no GitHub connected; once connected, linking a different GitHub account returns 409
 *   `PROVIDER_ALREADY_LINKED` (disconnect it first).
 * - `create_api_key`: `POST /v1/users/me/api-keys`. No target.
 * - `downgrade`: `POST /v1/users/me/downgrade`. No target.
 * - `remove_card`: `DELETE /v1/users/me/cards/:cardId`. Target: the card id.
 * - `disable_renewal`: `PATCH /v1/users/me/billing/renewal` with `auto_renew: false`. No target.
 * - `delete_workspace`: `DELETE /v1/workspaces/:id`. Target: the workspace id.
 * - `reset_database_password`: `POST /v1/databases/:id/credentials/reset`. Target: the database id.
 * - `revoke_sessions`: `DELETE /v1/users/me/sessions` (sign out of every other session). No target.
 */
export type APIActionCodeAction = "link_provider" | "create_api_key" | "downgrade" | "remove_card" | "disable_renewal" | "delete_workspace" | "reset_database_password" | "revoke_sessions";
export const APIActionCodeAction = {
	LINK_PROVIDER: "link_provider",
	CREATE_API_KEY: "create_api_key",
	DOWNGRADE: "downgrade",
	REMOVE_CARD: "remove_card",
	DISABLE_RENEWAL: "disable_renewal",
	DELETE_WORKSPACE: "delete_workspace",
	RESET_DATABASE_PASSWORD: "reset_database_password",
	REVOKE_SESSIONS: "revoke_sessions",
} as const;

/** Sign-in providers that `link_provider` targets. */
export type APIActionCodeProvider = "google" | "github" | "discord";
export const APIActionCodeProvider = {
	GOOGLE: "google",
	GITHUB: "github",
	DISCORD: "discord",
} as const;

/** Name of the request header that carries the confirmation code. */
export const ACTION_CODE_HEADER = "X-Action-Code";

/** A confirmation code was sent to the account e-mail. The code itself only travels by e-mail. */
export interface APIActionCodeRequested {
	/** When the code stops working (10 minutes after the request). */
	expires_at: ISODateString;
}
