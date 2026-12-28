import { WORKSPACE_ERROR_CODES } from "./workspace";

/**
 * Error sentinels of the template routes. Stable English codes returned in `code`; clients are expected to translate them.
 * @see https://docs.vertracloud.app/api-reference/endpoint/templates/get
 */
export const TEMPLATE_ERROR_CODES = {
	/** 404 — the template does not exist, was removed or is not visible to the caller. */
	TEMPLATE_NOT_FOUND: "TEMPLATE_NOT_FOUND",
	/** 404 — the template has no version with that number or id. */
	TEMPLATE_VERSION_NOT_FOUND: "TEMPLATE_VERSION_NOT_FOUND",
	/** 409 — another template of yours already uses the slug. */
	TEMPLATE_SLUG_TAKEN: "TEMPLATE_SLUG_TAKEN",
	/** 400 — the manifest is not valid; `details` is an `APITemplateManifestInvalidDetails`: `{ issues }`. */
	TEMPLATE_MANIFEST_INVALID: "TEMPLATE_MANIFEST_INVALID",
	/** 400 — an answer to a question is missing or invalid; `details.issues` lists the questions. */
	TEMPLATE_INPUT_INVALID: "TEMPLATE_INPUT_INVALID",
	/** 400 — a service that runs code was sent without its source file. */
	TEMPLATE_SOURCE_REQUIRED: "TEMPLATE_SOURCE_REQUIRED",
	/** 400 — the code sent to become a template holds a secret (a `.env` file, a private key or a token); `details` is `{ files: string[] }` with the paths. Remove the secret and send it again. */
	TEMPLATE_SECRET_IN_SOURCE: "TEMPLATE_SECRET_IN_SOURCE",
	/** 404 — the linked repository has no template manifest at its root. */
	TEMPLATE_GITHUB_MANIFEST_NOT_FOUND: "TEMPLATE_GITHUB_MANIFEST_NOT_FOUND",
	/** 403 — the plan is below what the template needs; `details` carries the `TemplateFitReason` and the plan required. */
	TEMPLATE_PLAN_REQUIRED: "TEMPLATE_PLAN_REQUIRED",
	/** 400 — not enough free memory for the template; `details` carries the memory needed and the memory free. */
	TEMPLATE_RAM_INSUFFICIENT: "TEMPLATE_RAM_INSUFFICIENT",
	/** 403 — the template runs an image and every custom image slot of the account is in use. */
	TEMPLATE_IMAGE_SLOTS_EXHAUSTED: "TEMPLATE_IMAGE_SLOTS_EXHAUSTED",
	/** 403 — the route reads or changes the code, files, commands or variables of an app that comes from a closed template. */
	TEMPLATE_CLOSED: "TEMPLATE_CLOSED",
	/** 403 — `PATCH /v1/apps/:id/config` changes a deploy setting that the template of the app locks (`deploy.zero_downtime` or `deploy.auto_rollback` with `locked: true`); `details` is `{ setting: "zero_downtime" | "auto_rollback" }`. Going back to the value of the template is always accepted. */
	TEMPLATE_SETTING_LOCKED: "TEMPLATE_SETTING_LOCKED",
	/** 403 — the plan's limit of private templates was reached. */
	TEMPLATE_PRIVATE_LIMIT_REACHED: "TEMPLATE_PRIVATE_LIMIT_REACHED",
	/** 409 — another deploy of the same template or stack is running. */
	TEMPLATE_DEPLOY_IN_PROGRESS: "TEMPLATE_DEPLOY_IN_PROGRESS",
	/** The deploy failed and was undone; `details.step` is the step that failed. */
	TEMPLATE_DEPLOY_FAILED: "TEMPLATE_DEPLOY_FAILED",
	/** 404 — the deploy job was not found. */
	TEMPLATE_DEPLOY_NOT_FOUND: "TEMPLATE_DEPLOY_NOT_FOUND",
	/** 409 — the `Idempotency-Key` was already used with a different request. */
	IDEMPOTENCY_KEY_CONFLICT: "IDEMPOTENCY_KEY_CONFLICT",
	/** 403 when creating an app from the image, 409 when rebuilding, committing to, linking a repository to or editing the context of it, and 409 when deleting the template image slot while an app of the template still runs it — the image of a template can only be used through the template. The slot is released when the last app that uses it is deleted. */
	IMAGE_TEMPLATE_ONLY: "IMAGE_TEMPLATE_ONLY",
	/** 403 — an app that came from a share link cannot be saved as a template or shared. */
	TEMPLATE_SAVE_NOT_ALLOWED: "TEMPLATE_SAVE_NOT_ALLOWED",
	/** 409 — the update cannot go ahead; `details` is an `APITemplateUpdateBlockedDetails` with the reason. */
	TEMPLATE_UPDATE_BLOCKED: "TEMPLATE_UPDATE_BLOCKED",
	/** 409 — the template is deprecated and cannot be used for new apps. */
	TEMPLATE_DEPRECATED: "TEMPLATE_DEPRECATED",
	/** 400 — the version asked for cannot be chosen: the template does not allow picking earlier versions. */
	TEMPLATE_VERSION_NOT_SELECTABLE: "TEMPLATE_VERSION_NOT_SELECTABLE",
	/** 404 — the share link does not exist. */
	SHARE_LINK_NOT_FOUND: "SHARE_LINK_NOT_FOUND",
	/** 410 — the author revoked the share link. */
	SHARE_LINK_REVOKED: "SHARE_LINK_REVOKED",
	/** 410 — the share link expired. */
	SHARE_LINK_EXPIRED: "SHARE_LINK_EXPIRED",
	/** 410 — the share link reached its limit of uses. */
	SHARE_LINK_EXHAUSTED: "SHARE_LINK_EXHAUSTED",
	/** 403 — the variable is injected by the template and cannot be read or changed. */
	MANAGED_ENV_READONLY: "MANAGED_ENV_READONLY",
	/** 409 — the change detaches the application from its template (it stops receiving versions); repeat the request with `confirm_detach` set to confirm. `details` is an `APITemplateDetachConfirmationDetails`. */
	TEMPLATE_DETACH_CONFIRMATION_REQUIRED: "TEMPLATE_DETACH_CONFIRMATION_REQUIRED",
	/** 409 — the template marks the service as migrating its data on update, so rolling back only the code is blocked; `details` is an `APITemplateRollbackRequiresDataDetails`. Restore the snapshot the update took instead. */
	TEMPLATE_ROLLBACK_REQUIRES_DATA: "TEMPLATE_ROLLBACK_REQUIRES_DATA",
	/** The storage the template catalog is imported from is not configured or not reachable, so the catalog cannot be updated. */
	TEMPLATE_STORAGE_UNAVAILABLE: "TEMPLATE_STORAGE_UNAVAILABLE",
} as const;
export type TemplateErrorCode = (typeof TEMPLATE_ERROR_CODES)[keyof typeof TEMPLATE_ERROR_CODES];

/**
 * Error sentinels of the stack routes. Stable English codes returned in `code`; clients are expected to translate them.
 * @see https://docs.vertracloud.app/api-reference/endpoint/stacks/get
 */
export const STACK_ERROR_CODES = {
	/** 404 — the stack was not found. */
	STACK_NOT_FOUND: "STACK_NOT_FOUND",
	/** 409 — the resource is already in another stack, or is not in the same account or workspace as the stack. */
	STACK_MEMBER_CONFLICT: "STACK_MEMBER_CONFLICT",
	/** 404 — the resource is not a member of the stack. */
	STACK_MEMBER_NOT_FOUND: "STACK_MEMBER_NOT_FOUND",
	/** 404 — the stack has no connection with that id. */
	STACK_BINDING_NOT_FOUND: "STACK_BINDING_NOT_FOUND",
	/** 400 — the network mode is not accepted: only `public` can be used. */
	STACK_NETWORK_MODE_UNAVAILABLE: "STACK_NETWORK_MODE_UNAVAILABLE",
	/** 403 — the member comes from a closed template and cannot leave the stack. */
	STACK_SERVICE_LOCKED: "STACK_SERVICE_LOCKED",
	/** 400 — `confirm_name` is not the stack name. */
	STACK_NAME_MISMATCH: "STACK_NAME_MISMATCH",
	/** 400 — the folder has no application, or no database, to put in a stack. */
	STACK_TRANSFORM_EMPTY: "STACK_TRANSFORM_EMPTY",
	/** 409 — the stack already has a Blob folder with that prefix. */
	STACK_BLOB_PREFIX_TAKEN: "STACK_BLOB_PREFIX_TAKEN",
	/** 409 — reason of a restore job of a stack snapshot: a member restored before this one failed, so this one was not restored and stays as it was. */
	STACK_RESTORE_MEMBER_FAILED: "STACK_RESTORE_MEMBER_FAILED",
} as const;
export type StackErrorCode = (typeof STACK_ERROR_CODES)[keyof typeof STACK_ERROR_CODES];

/**
 * Error sentinels of the Web Analytics routes (`/v1/apps/:id/analytics*`). A bad window is `INVALID_RANGE`
 * and too many queries is `RATE_LIMIT_EXCEEDED`, both shared with other routes.
 * @see https://docs.vertracloud.app/api-reference/endpoint/apps/analytics/traffic
 */
export const ANALYTICS_ERROR_CODES = {
	/** 403 — the plan does not include the performance details (`features.web_analytics_performance`). */
	PLAN_DOES_NOT_SUPPORT_WEB_ANALYTICS_PERFORMANCE: "PLAN_DOES_NOT_SUPPORT_WEB_ANALYTICS_PERFORMANCE",
	/** 403 — the plan does not include the request log (`features.web_analytics_requests`). */
	PLAN_DOES_NOT_SUPPORT_WEB_ANALYTICS_REQUESTS: "PLAN_DOES_NOT_SUPPORT_WEB_ANALYTICS_REQUESTS",
	/** 400 — `start` is earlier than the plan can read (`limits.web_analytics_history_days`); `details` is an `APIApplicationAnalyticsRangeExceedsPlanDetails`. */
	ANALYTICS_RANGE_EXCEEDS_PLAN: "ANALYTICS_RANGE_EXCEEDS_PLAN",
	/** 503 — analytics is under high demand and no earlier answer is available. Try again after `details.retry_after` seconds (also sent in the `Retry-After` header). */
	ANALYTICS_BUSY: "ANALYTICS_BUSY",
} as const;
export type AnalyticsErrorCode = (typeof ANALYTICS_ERROR_CODES)[keyof typeof ANALYTICS_ERROR_CODES];

/**
 * Error sentinels of the referral routes (`/v1/referrals*`). Dashboard session only; API keys get 403 `API_KEY_SCOPE_DENIED`.
 * Stable English codes returned in `code`; clients are expected to translate them.
 */
export const REFERRAL_ERROR_CODES = {
	/** 400 — the code does not exist or its link is disabled. The answer is the same for both, so it does not reveal whether a code exists. */
	REFERRAL_CODE_INVALID: "REFERRAL_CODE_INVALID",
	/** 409 — the account already has a referrer; the first attribution is final. */
	REFERRAL_ALREADY_ATTRIBUTED: "REFERRAL_ALREADY_ATTRIBUTED",
	/** 400 — the code belongs to the same account. */
	REFERRAL_SELF: "REFERRAL_SELF",
	/** 409 — the account already paid an order, so it can no longer be referred. */
	REFERRAL_ALREADY_PAID: "REFERRAL_ALREADY_PAID",
} as const;
export type ReferralErrorCode = (typeof REFERRAL_ERROR_CODES)[keyof typeof REFERRAL_ERROR_CODES];

/** Stable error sentinels returned by routes available to API keys. */
export const API_ERROR_CODES = {
	ACCESS_DENIED: "ACCESS_DENIED",
	API_KEY_INVALID: "API_KEY_INVALID",
	// Key management (`/v1/users/me/api-keys`) — dashboard-session routes.
	API_KEY_NOT_FOUND: "API_KEY_NOT_FOUND",
	API_KEY_LIMIT_REACHED: "API_KEY_LIMIT_REACHED",
	API_KEY_INVALID_NAME: "API_KEY_INVALID_NAME",
	API_KEY_INVALID_SCOPES: "API_KEY_INVALID_SCOPES",
	API_KEY_INVALID_IPS: "API_KEY_INVALID_IPS",
	API_KEY_IP_DENIED: "API_KEY_IP_DENIED",
	API_KEY_SCOPE_DENIED: "API_KEY_SCOPE_DENIED",
	/** 403 — the route only accepts a dashboard session; API keys are refused. */
	WEBSITE_ONLY: "WEBSITE_ONLY",
	/** 403 — dashboard session only: the request needs a captcha right now. Solve the challenge and repeat the request with `turnstile_token`. */
	CAPTCHA_REQUIRED: "CAPTCHA_REQUIRED",
	/**
	 * 403 — dashboard session only: the action needs a confirmation code sent by e-mail. `details` is `{ action: APIActionCodeAction }`.
	 * Ask for the code with `POST /v1/users/me/action-codes` and repeat the request with the `X-Action-Code` header. API keys never get it.
	 */
	ACTION_CODE_REQUIRED: "ACTION_CODE_REQUIRED",
	/** 400 — the `X-Action-Code` is wrong, expired, already used, or was issued for another action or target. Each wrong code counts as an attempt. */
	ACTION_CODE_INVALID: "ACTION_CODE_INVALID",
	/** 429 — too many wrong codes (sign-in code or `X-Action-Code`): the code was discarded. Ask for a new one. */
	TOO_MANY_ATTEMPTS: "TOO_MANY_ATTEMPTS",
	/** 400 — the sign-in code sent by e-mail is wrong or was already used. */
	INVALID_CODE: "INVALID_CODE",
	/** 400 — the sign-in code sent by e-mail expired; ask for a new one. */
	EXPIRED_CODE: "EXPIRED_CODE",
	/** 409 — the account already has another account of this sign-in provider linked; unlink it first. */
	PROVIDER_ALREADY_LINKED: "PROVIDER_ALREADY_LINKED",
	/** 400 — this sign-in provider account is already linked to another Vertra Cloud account. */
	ACCOUNT_ALREADY_LINKED: "ACCOUNT_ALREADY_LINKED",
	/** 503 — a service the request depends on is temporarily unavailable; try again in a few seconds (`Retry-After` when sent). It is also what an API key request gets when the key cannot be verified right now: the key is not rejected, so repeat the request after `Retry-After`. */
	SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
	AUTH_TOKEN_MISSING: "AUTH_TOKEN_MISSING",
	/** 401 — the session token is genuine but not accepted yet, for example right after it was issued or renewed. Get a fresh session token and repeat the request once; unlike a revoked session, do not sign the user out. Dashboard sessions only: API keys never get it. */
	SESSION_TOKEN_STALE: "SESSION_TOKEN_STALE",
	/** 401 — the dashboard session was ended (signed out, revoked or expired). Sign in again. Dashboard sessions only: a rejected API key answers `API_KEY_INVALID`. */
	SESSION_REVOKED: "SESSION_REVOKED",
	ACCOUNT_BANNED: "ACCOUNT_BANNED",
	APP_SHIELD_COOLDOWN: "APP_SHIELD_COOLDOWN",
	APP_BANNED: "APP_BANNED",
	APP_ALREADY_PUBLISHED: "APP_ALREADY_PUBLISHED",
	APP_HAS_NO_SUBDOMAIN: "APP_HAS_NO_SUBDOMAIN",
	/** 409 — the application is still building; wait until the build ends. */
	APP_BUILDING: "APP_BUILDING",
	/** 413 — the application is too large to be saved as a template. */
	DOWNLOAD_TOO_LARGE: "DOWNLOAD_TOO_LARGE",
	APP_NOT_FOUND: "APP_NOT_FOUND",
	APP_NOT_PUBLISHED: "APP_NOT_PUBLISHED",
	APP_ALREADY_IN_WORKSPACE: "APP_ALREADY_IN_WORKSPACE",
	APP_NOT_FOUND_IN_WORKSPACE: "APP_NOT_FOUND_IN_WORKSPACE",
	/** 403 — the API key is restricted to a Blob folder (`blob_prefix`) and the operation is outside it, or it is an account-level operation (rules, domains, statistics). */
	BLOB_PREFIX_DENIED: "BLOB_PREFIX_DENIED",
	/** 403 — the API key was created by the platform for a stack: it cannot be edited, only revoked together with the stack. */
	API_KEY_MANAGED: "API_KEY_MANAGED",
	/** 404 — the object was not found. */
	BLOB_OBJECT_NOT_FOUND: "BLOB_OBJECT_NOT_FOUND",
	/** 409 — the path is taken and `overwrite` is not set. */
	BLOB_OBJECT_ALREADY_EXISTS: "BLOB_OBJECT_ALREADY_EXISTS",
	/** 404 — the upload does not exist, is not yours, or is already completed or aborted. */
	BLOB_UPLOAD_NOT_FOUND: "BLOB_UPLOAD_NOT_FOUND",
	/** 410 — the upload passed its deadline. */
	BLOB_UPLOAD_EXPIRED: "BLOB_UPLOAD_EXPIRED",
	/** 409 — parts are missing or the stored size differs from the declared size. */
	BLOB_UPLOAD_INCOMPLETE: "BLOB_UPLOAD_INCOMPLETE",
	/** 409 — more uploads open than the plan allows. */
	BLOB_UPLOAD_LIMIT: "BLOB_UPLOAD_LIMIT",
	/** 400 — the SHA-256 sent does not match the file. */
	BLOB_CHECKSUM_MISMATCH: "BLOB_CHECKSUM_MISMATCH",
	/** 413 — the file exceeds the plan, single-request upload, folder rule or upload token limit. */
	BLOB_FILE_TOO_LARGE: "BLOB_FILE_TOO_LARGE",
	/** 403 — Blob Storage is suspended for the account (grace period, abuse or deletion). */
	BLOB_NAMESPACE_SUSPENDED: "BLOB_NAMESPACE_SUSPENDED",
	/** 401 — the upload token does not exist, expired or was revoked. */
	BLOB_UPLOAD_TOKEN_INVALID: "BLOB_UPLOAD_TOKEN_INVALID",
	/** 401 — the upload token has no uses left. */
	BLOB_UPLOAD_TOKEN_EXHAUSTED: "BLOB_UPLOAD_TOKEN_EXHAUSTED",
	/** 403 — upload tokens only work on the upload routes. */
	BLOB_UPLOAD_TOKEN_NOT_ALLOWED: "BLOB_UPLOAD_TOKEN_NOT_ALLOWED",
	/** 403 — the path, size or extension is outside what the upload token allows. */
	BLOB_UPLOAD_TOKEN_CONSTRAINT: "BLOB_UPLOAD_TOKEN_CONSTRAINT",
	/** 404 — the share does not exist, was revoked or expired. */
	BLOB_SHARE_NOT_FOUND: "BLOB_SHARE_NOT_FOUND",
	/** 410 — the share reached its download limit. */
	BLOB_SHARE_EXHAUSTED: "BLOB_SHARE_EXHAUSTED",
	/** 401 — wrong share password. */
	BLOB_SHARE_PASSWORD_INVALID: "BLOB_SHARE_PASSWORD_INVALID",
	/** 409 — the `If-Match` of the rule list is outdated; read it again. */
	BLOB_RULES_CONFLICT: "BLOB_RULES_CONFLICT",
	/** 409 — more folder rules than the plan allows. */
	BLOB_RULE_LIMIT: "BLOB_RULE_LIMIT",
	/** 409 — more custom domains than the plan allows. */
	BLOB_CUSTOM_DOMAIN_LIMIT: "BLOB_CUSTOM_DOMAIN_LIMIT",
	/** 409 — the hostname is already in use. */
	BLOB_CUSTOM_DOMAIN_TAKEN: "BLOB_CUSTOM_DOMAIN_TAKEN",
	/** 404 — the domain was not found. */
	BLOB_CUSTOM_DOMAIN_NOT_FOUND: "BLOB_CUSTOM_DOMAIN_NOT_FOUND",
	/** 422 — the file extension is blocked, outside the rule or token, or the content is an executable. */
	BLOCKED_FILE_TYPE: "BLOCKED_FILE_TYPE",
	/** 403 — the upload would exceed the storage quota. */
	STORAGE_QUOTA_EXCEEDED: "STORAGE_QUOTA_EXCEEDED",
	BUILD_FAILED: "BUILD_FAILED",
	BUILD_TIMEOUT: "BUILD_TIMEOUT",
	/** The build was interrupted before it finished; start it again with a restart. */
	BUILD_INTERRUPTED: "BUILD_INTERRUPTED",
	/** 400 — the order needs complete billing details for the service invoice (name, address and, in Brazil, CPF/CNPJ). Fill them with `PUT /v1/users/me/billing`. */
	BILLING_DETAILS_INCOMPLETE: "BILLING_DETAILS_INCOMPLETE",
	/** 400 — billing details failed validation; the field is in `details.path`. */
	BILLING_DETAILS_INVALID: "BILLING_DETAILS_INVALID",
	/** 400 on orders, 403 on applications and databases — the tax authority refused the CPF or CNPJ of the account (`APIBillingDetails.tax_id_rejection`). Correct it with `PUT /v1/users/me/billing`. Until then the account is read-only: reading, stopping and deleting still work. */
	BILLING_TAX_ID_REJECTED: "BILLING_TAX_ID_REJECTED",
	/** 402 — the bank refused the card charge. */
	CARD_DECLINED: "CARD_DECLINED",
	CARD_NOT_FOUND: "CARD_NOT_FOUND",
	/**
	 * 429 — dashboard session only: too many declined card attempts, or too many new cards in a day. Adding a card and paying
	 * with a card are paused; `details` is an `APICardAttemptsLockedDetails` (`retry_after` in seconds, `scope`). Nothing is sent to the card network.
	 */
	CARD_ATTEMPTS_LOCKED: "CARD_ATTEMPTS_LOCKED",
	CERTIFICATE_NOT_FOUND: "CERTIFICATE_NOT_FOUND",
	CONTAINER_ALREADY_RUNNING: "CONTAINER_ALREADY_RUNNING",
	/** 400 — no active coupon with this code. */
	COUPON_INVALID: "COUPON_INVALID",
	COUPON_INACTIVE: "COUPON_INACTIVE",
	COUPON_NOT_STARTED: "COUPON_NOT_STARTED",
	COUPON_EXPIRED: "COUPON_EXPIRED",
	/** 400 — the coupon reached its total number of uses. */
	COUPON_EXHAUSTED: "COUPON_EXHAUSTED",
	/** 400 — the account already used this coupon as many times as allowed. */
	COUPON_USER_LIMIT: "COUPON_USER_LIMIT",
	/** 400 — the coupon is not available to this account. */
	COUPON_AUDIENCE: "COUPON_AUDIENCE",
	/** 400 — the coupon does not apply to this plan. */
	COUPON_PLAN: "COUPON_PLAN",
	/** 400 — the coupon does not apply to this billing period. */
	COUPON_DURATION: "COUPON_DURATION",
	COUPON_PAYMENT_METHOD: "COUPON_PAYMENT_METHOD",
	CUSTOM_DOMAIN_RECORD_NOT_FOUND: "CUSTOM_DOMAIN_RECORD_NOT_FOUND",
	CUSTOM_DOMAIN_REGISTRATION_FAILED: "CUSTOM_DOMAIN_REGISTRATION_FAILED",
	DAILY_QUOTA_EXCEEDED: "DAILY_QUOTA_EXCEEDED",
	DATABASE_NOT_FOUND: "DATABASE_NOT_FOUND",
	DATABASE_NOT_RUNNING: "DATABASE_NOT_RUNNING",
	/** 503 — the database is not ready yet; try again shortly. */
	DATABASE_NOT_READY: "DATABASE_NOT_READY",
	DATABASE_ALREADY_IN_WORKSPACE: "DATABASE_ALREADY_IN_WORKSPACE",
	DATABASE_NOT_FOUND_IN_WORKSPACE: "DATABASE_NOT_FOUND_IN_WORKSPACE",
	DATABASE_PERSISTENCE_FAILED: "DATABASE_PERSISTENCE_FAILED",
	DEPLOY_FAILED: "DEPLOY_FAILED",
	DEPLOYMENT_NOT_FOUND: "DEPLOYMENT_NOT_FOUND",
	DEPLOY_RATE_LIMITED: "DEPLOY_RATE_LIMITED",
	/** 409 — another application already uses the hostname (400 only on the removed `/network/custom` route). */
	DOMAIN_ALREADY_IN_USE: "DOMAIN_ALREADY_IN_USE",
	/** 404 — the application has no domain with that id. */
	DOMAIN_NOT_FOUND: "DOMAIN_NOT_FOUND",
	/** The plan's limit of custom domains per application was reached (the automatic `www` does not count). */
	DOMAIN_LIMIT_REACHED: "DOMAIN_LIMIT_REACHED",
	/** The application already serves domains on 5 distinct ports besides `80`. */
	DOMAIN_PORT_LIMIT_REACHED: "DOMAIN_PORT_LIMIT_REACHED",
	/** 404 — the domain's DNS provider does not support automatic configuration. */
	DOMAIN_CONNECT_UNAVAILABLE: "DOMAIN_CONNECT_UNAVAILABLE",
	/** 404 — the image does not exist or the caller cannot access it. */
	IMAGE_NOT_FOUND: "IMAGE_NOT_FOUND",
	/** 403 — the plan's limit of custom images was reached (images in any state count). */
	MAX_IMAGES_REACHED: "MAX_IMAGES_REACHED",
	/** 403 — the plan does not include custom Docker images. */
	PLAN_DOES_NOT_SUPPORT_CUSTOM_IMAGES: "PLAN_DOES_NOT_SUPPORT_CUSTOM_IMAGES",
	/** 409 — the image is the source of the current version of one of your private templates; `details` is `{ templates: string[] }` with their ids. Remove or replace it in the template first. */
	IMAGE_IN_USE: "IMAGE_IN_USE",
	/** 409 — the image already has a build running. */
	IMAGE_BUILD_IN_PROGRESS: "IMAGE_BUILD_IN_PROGRESS",
	/** 409 — the image has no successful build yet, so it cannot be used to create apps. */
	IMAGE_NOT_READY: "IMAGE_NOT_READY",
	/** 400 — there is no file named exactly `Dockerfile` at the root of the build context. */
	DOCKERFILE_NOT_FOUND: "DOCKERFILE_NOT_FOUND",
	/** 400 — the `Dockerfile` has a refused instruction; `details` is an `APIDockerfileRefusedDetails`: `{ issues }` lists the `DockerfileIssueCode` findings. */
	DOCKERFILE_REFUSED: "DOCKERFILE_REFUSED",
	/** 409 — another of your images already uses this name (names are unique per account). `details.path` is `"name"`. */
	IMAGE_NAME_TAKEN: "IMAGE_NAME_TAKEN",
	/** 400 — `confirm_name` is not the image name. */
	IMAGE_NAME_MISMATCH: "IMAGE_NAME_MISMATCH",
	/** 404 — the image has no version with that id. */
	IMAGE_VERSION_NOT_FOUND: "IMAGE_VERSION_NOT_FOUND",
	/** 503 — image builds are unavailable at the moment, or a build waited too long in the queue. Try again later. */
	IMAGE_BUILDER_UNAVAILABLE: "IMAGE_BUILDER_UNAVAILABLE",
	/** 429 — too many image builds: the daily limit of the plan (per owner) or the hourly limit on the same image. `details` is an `APIImageBuildRateLimitedDetails`; try again at `retry_at`. */
	IMAGE_BUILD_RATE_LIMITED: "IMAGE_BUILD_RATE_LIMITED",
	/** 413 — the build context is too large: more than 100 MB compressed, more than 512 MB uncompressed, more than 50,000 entries, or a `Dockerfile` larger than 1 MB. */
	IMAGE_CONTEXT_TOO_LARGE: "IMAGE_CONTEXT_TOO_LARGE",
	/** 404 — the `upload_id` was not found, expired or was already used. Reserve a new upload. */
	IMAGE_UPLOAD_NOT_FOUND: "IMAGE_UPLOAD_NOT_FOUND",
	/** 409 — the reserved upload has not been received yet (the `PUT` to the upload URL did not finish or was refused). */
	IMAGE_UPLOAD_INCOMPLETE: "IMAGE_UPLOAD_INCOMPLETE",
	/** Build error — the built image is larger than 10 GB uncompressed. */
	IMAGE_TOO_LARGE: "IMAGE_TOO_LARGE",
	/** Build error — the image sets a label in a namespace reserved for the platform (such as `vertra.*`; the build log names the refused label). */
	IMAGE_LABEL_REFUSED: "IMAGE_LABEL_REFUSED",
	/** Build error — the image declares a `VOLUME` inside `/app`, which is the application's own persistent disk. */
	IMAGE_VOLUME_REFUSED: "IMAGE_VOLUME_REFUSED",
	/** 400 — the application runs a custom image and has no port yet: send `port` to publish it on the web. */
	IMAGE_APP_PORT_REQUIRED: "IMAGE_APP_PORT_REQUIRED",
	/** 400 — the field (`main_file`, `language`, `version`, `start_command` or `build_command`) does not apply to an application that runs a custom image: it comes from the image. */
	IMAGE_APP_FIELD_NOT_APPLICABLE: "IMAGE_APP_FIELD_NOT_APPLICABLE",
	/** 409 — the application runs a custom image, so its code cannot be written into `/app` or deployed from GitHub; update the image instead. */
	IMAGE_APP_CODE_NOT_APPLICABLE: "IMAGE_APP_CODE_NOT_APPLICABLE",
	ENV_LIMIT_EXCEEDED: "ENV_LIMIT_EXCEEDED",
	ENV_DUPLICATE_KEY: "ENV_DUPLICATE_KEY",
	ENV_NOT_FOUND: "ENV_NOT_FOUND",
	FETCH_ZIP_ERROR: "FETCH_ZIP_ERROR",
	/** 413 when the file manager reads or saves a file above its limit (`details` is an `APIFileTooLargeDetails`); 400 when an uploaded zip is above the upload limit. */
	FILE_TOO_LARGE: "FILE_TOO_LARGE",
	FILE_MODIFIED: "FILE_MODIFIED",
	FILE_NOT_FOUND: "FILE_NOT_FOUND",
	FILE_OR_FOLDER_NOT_FOUND: "FILE_OR_FOLDER_NOT_FOUND",
	FORBIDDEN: "FORBIDDEN",
	FORBIDDEN_DOMAIN: "FORBIDDEN_DOMAIN",
	FORBIDDEN_PATH: "FORBIDDEN_PATH",
	FORBIDDEN_KEY: "FORBIDDEN_KEY",
	INSTALLATION_NOT_FOUND: "INSTALLATION_NOT_FOUND",
	INSTALL_SHIELD_BLOCKED: "INSTALL_SHIELD_BLOCKED",
	INSTALL_TIMEOUT: "INSTALL_TIMEOUT",
	INSTALL_FAILED: "INSTALL_FAILED",
	INSTALL_CANCELLED: "INSTALL_CANCELLED",
	INSTALL_OUT_OF_MEMORY: "INSTALL_OUT_OF_MEMORY",
	INSUFFICIENT_MEMORY: "INSUFFICIENT_MEMORY",
	INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
	INVALID_CONFIG: "INVALID_CONFIG",
	INVALID_CUSTOM_DOMAIN_FORMAT: "INVALID_CUSTOM_DOMAIN_FORMAT",
	INVALID_DATABASE_VERSION: "INVALID_DATABASE_VERSION",
	INVALID_HOSTNAME_FOR_APP: "INVALID_HOSTNAME_FOR_APP",
	INVALID_LANGUAGE: "INVALID_LANGUAGE",
	INVALID_MEMORY_FORMAT: "INVALID_MEMORY_FORMAT",
	INVALID_MONTHS: "INVALID_MONTHS",
	INVALID_OR_EXPIRED_CODE: "INVALID_OR_EXPIRED_CODE",
	INVALID_PARAMS: "INVALID_PARAMS",
	INVALID_PAYLOAD: "INVALID_PAYLOAD",
	INVALID_PATH: "INVALID_PATH",
	/** `path_prefix` must start with `/`, have no trailing `/` and use literal characters only. */
	INVALID_PATH_PREFIX: "INVALID_PATH_PREFIX",
	/** `port` must be an integer from 1 to 65535. */
	INVALID_DOMAIN_PORT: "INVALID_DOMAIN_PORT",
	/** `redirect_to` must be another `active` domain of the same application and must not form a loop. */
	INVALID_REDIRECT_TARGET: "INVALID_REDIRECT_TARGET",
	INVALID_PLAN: "INVALID_PLAN",
	INVALID_PLAN_NAME: "INVALID_PLAN_NAME",
	INVALID_RAM_LIMIT: "INVALID_RAM_LIMIT",
	/** 400 — the time window is logically invalid: `start` is after `end`, `end` is in the future or the window is longer than the route allows (30 days for analytics). A malformed date is a `400 VALIDATION_ERROR` instead. */
	INVALID_RANGE: "INVALID_RANGE",
	INVALID_SUBDOMAIN_FORMAT: "INVALID_SUBDOMAIN_FORMAT",
	INVALID_VERSION: "INVALID_VERSION",
	INVALID_ZIP: "INVALID_ZIP",
	INVALID_ZIP_STRUCTURE: "INVALID_ZIP_STRUCTURE",
	MAIN_FILE_NOT_FOUND: "MAIN_FILE_NOT_FOUND",
	MAX_APPS_REACHED: "MAX_APPS_REACHED",
	MAX_DATABASES_REACHED: "MAX_DATABASES_REACHED",
	MEMORY_BELOW_MINIMUM: "MEMORY_BELOW_MINIMUM",
	MEMORY_LIMIT_EXCEEDED: "MEMORY_LIMIT_EXCEEDED",
	MEMORY_MUST_BE_INTEGER: "MEMORY_MUST_BE_INTEGER",
	MEMORY_REQUIRED: "MEMORY_REQUIRED",
	MISSING_HEADERS: "MISSING_HEADERS",
	MISSING_PLAN_OR_MONTHS: "MISSING_PLAN_OR_MONTHS",
	MISSING_CONTENT: "MISSING_CONTENT",
	/** 409 — a region move of this resource is queued or running; `details.move_id` when the caller can see the resource. */
	MOVE_IN_PROGRESS: "MOVE_IN_PROGRESS",
	/** 429 — the resource reached its limit of region moves; `details.retry_after` and `details.limit`, and the `Retry-After` header carries the same seconds. */
	MOVE_LIMIT_REACHED: "MOVE_LIMIT_REACHED",
	/** 404 — the move does not exist or belongs to another resource. */
	MOVE_NOT_FOUND: "MOVE_NOT_FOUND",
	/** 409 — the move already started and can no longer be canceled. */
	MOVE_NOT_CANCELABLE: "MOVE_NOT_CANCELABLE",
	/** Reason of a failed move: it did not complete; the resource is back where it was. */
	MOVE_FAILED: "MOVE_FAILED",
	/** Reason of a failed move: the destination region could not take the resource. */
	MOVE_TARGET_UNAVAILABLE: "MOVE_TARGET_UNAVAILABLE",
	/** Reason of a failed move: the application did not start in the destination and went back to the origin. */
	MOVE_START_FAILED: "MOVE_START_FAILED",
	/** Reason of a failed move: it took too long and was stopped. */
	MOVE_TIMEOUT: "MOVE_TIMEOUT",
	/** Reason of a failed move: the move could not finish; the resource is stopped in the destination region with all its data. */
	MOVE_STOPPED_AT_TARGET: "MOVE_STOPPED_AT_TARGET",
	NOT_AN_UPGRADE: "NOT_AN_UPGRADE",
	NO_AUTHORIZED_PATHS: "NO_AUTHORIZED_PATHS",
	NO_CHANGES_PROVIDED: "NO_CHANGES_PROVIDED",
	NO_FIELDS_TO_UPDATE: "NO_FIELDS_TO_UPDATE",
	NO_FILE_UPLOADED: "NO_FILE_UPLOADED",
	/** 409 — another operation is running on the resource or the account. When creating a snapshot, `details` is an `APIOperationInProgressDetails` (`job_id` of the manual snapshot already running, only when it is of the same resource). When paying an order, a previous payment of that order is still being confirmed: try again after the `Retry-After` header. */
	OPERATION_IN_PROGRESS: "OPERATION_IN_PROGRESS",
	ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
	ORDER_NOT_PAID: "ORDER_NOT_PAID",
	ORDER_NOT_PAYABLE: "ORDER_NOT_PAYABLE",
	ORDER_NOT_REFUNDED: "ORDER_NOT_REFUNDED",
	/** 404 — the order has no payment receipt (unpaid, redeemed code or paid before receipts existed). */
	ORDER_RECEIPT_UNAVAILABLE: "ORDER_RECEIPT_UNAVAILABLE",
	OWNER_APP_WITHOUT_LIMITS: "OWNER_APP_WITHOUT_LIMITS",
	PAYLOAD_TOO_LARGE: "PAYLOAD_TOO_LARGE",
	/** 409 — a folder in the path is an existing file (writing `app/x.js` when `app` is a file). */
	PATH_IS_FILE: "PATH_IS_FILE",
	PENDING_ORDER_LIMIT_REACHED: "PENDING_ORDER_LIMIT_REACHED",
	PAYMENT_METHOD_UNAVAILABLE: "PAYMENT_METHOD_UNAVAILABLE",
	/** 503 — the payment could not be started right now: the payment processor is temporarily unavailable, and another payment method may still work. The order stays open and nothing was charged. Try again after `details.retry_after` seconds (also sent in the `Retry-After` header); `details` is an `APIPaymentProviderUnavailableDetails`. */
	PAYMENT_PROVIDER_UNAVAILABLE: "PAYMENT_PROVIDER_UNAVAILABLE",
	/** 403 — the plan does not include automatic rollback (`deploy.auto_rollback: true` below Intermediary). */
	PLAN_DOES_NOT_SUPPORT_AUTO_ROLLBACK: "PLAN_DOES_NOT_SUPPORT_AUTO_ROLLBACK",
	PLAN_DOES_NOT_SUPPORT_CUSTOM_DOMAIN: "PLAN_DOES_NOT_SUPPORT_CUSTOM_DOMAIN",
	PLAN_DOES_NOT_SUPPORT_CUSTOM_SUBDOMAIN: "PLAN_DOES_NOT_SUPPORT_CUSTOM_SUBDOMAIN",
	/** 403 — the plan does not include rollback to earlier releases. */
	PLAN_DOES_NOT_SUPPORT_ROLLBACK: "PLAN_DOES_NOT_SUPPORT_ROLLBACK",
	PLAN_DOES_NOT_SUPPORT_WEB_PUBLISH: "PLAN_DOES_NOT_SUPPORT_WEB_PUBLISH",
	/** 403 — the plan does not include zero-downtime deploys (`deploy.zero_downtime: "on"` below Enterprise). */
	PLAN_DOES_NOT_SUPPORT_ZERO_DOWNTIME: "PLAN_DOES_NOT_SUPPORT_ZERO_DOWNTIME",
	/** 403 — the account has no plan; creating applications or databases, starting or restarting them, deploying and publishing a site all require one. An account whose plan expired and is in grace gets `PLAN_IN_GRACE` instead. */
	PLAN_REQUIRED: "PLAN_REQUIRED",
	/** 403 — the plan expired and the account is in its grace period (`APIUserPlan.status` is `"grace"`): it is read-only, so creating applications or databases, starting or restarting them, deploying and publishing a site are refused. Nothing is deleted. `details` is an `APIPlanInGraceDetails`; paying any plan while in grace lifts it. Downgrading the plan is refused with it too. */
	PLAN_IN_GRACE: "PLAN_IN_GRACE",
	/** 400 — on orders: the applications and databases of the account reserve more memory than the smaller plan includes, running or not. `details` is an `APIPlanBelowUsageDetails`. Reduce or delete until it fits, or pick a plan that fits. */
	PLAN_BELOW_USAGE: "PLAN_BELOW_USAGE",
	PLAN_MISMATCH_FOR_RENEWAL: "PLAN_MISMATCH_FOR_RENEWAL",
	PLAN_NOT_ALLOWED: "PLAN_NOT_ALLOWED",
	/** 400 — the plan is no longer sold. */
	PLAN_NOT_FOR_SALE: "PLAN_NOT_FOR_SALE",
	/** 429 — too many requests. The `Retry-After` header (seconds) is always sent; the analytics routes also send `details.retry_after` with the same value, so do not rely on `details` for other routes. */
	RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
	REFUND_AMOUNT_EXCEEDS_PRICE: "REFUND_AMOUNT_EXCEEDS_PRICE",
	/** 400 — the region chosen on creation is not available to the account, or has no room for new resources now. */
	REGION_NOT_AVAILABLE: "REGION_NOT_AVAILABLE",
	/** 400 — the destination of a region move is the region the resource already runs in. */
	REGION_UNCHANGED: "REGION_UNCHANGED",
	/** 409 — the release is already the active one. */
	RELEASE_ALREADY_ACTIVE: "RELEASE_ALREADY_ACTIVE",
	/** 410 — the release's kept code has expired or is outside the limit of the plan. */
	RELEASE_EXPIRED: "RELEASE_EXPIRED",
	/** 404 — the release does not exist or belongs to another application. */
	RELEASE_NOT_FOUND: "RELEASE_NOT_FOUND",
	REPO_ALREADY_LINKED: "REPO_ALREADY_LINKED",
	/** 429 — a restore or a release rollback ran too recently; `details` is an `APIRestoreCooldownDetails` and the `Retry-After` header carries the same seconds. */
	RESTORE_COOLDOWN: "RESTORE_COOLDOWN",
	/** 409 — a restore is running on this resource; wait for it to finish. */
	RESTORE_IN_PROGRESS: "RESTORE_IN_PROGRESS",
	/** 422 — the snapshot does not match what was recorded when it was taken, so it cannot be restored. Nothing was changed. */
	SNAPSHOT_CORRUPTED: "SNAPSHOT_CORRUPTED",
	SNAPSHOT_ENGINE_MISMATCH: "SNAPSHOT_ENGINE_MISMATCH",
	/** 400 — the snapshot does not fit in the target's storage; `details` is an `APISnapshotExceedsStorageDetails`. */
	SNAPSHOT_EXCEEDS_STORAGE: "SNAPSHOT_EXCEEDS_STORAGE",
	/**
	 * The snapshot was not taken; nothing was saved. 422 — manual snapshot of a database whose data could not be exported (for example, a database
	 * with no data of yours yet). 500 — any other case, on our side; try again later.
	 */
	SNAPSHOT_FAILED: "SNAPSHOT_FAILED",
	SNAPSHOT_IMPORT_FAILED: "SNAPSHOT_IMPORT_FAILED",
	SNAPSHOT_NOT_FOUND: "SNAPSHOT_NOT_FOUND",
	/** 504 — the snapshot took too long and was cancelled. */
	SNAPSHOT_TIMEOUT: "SNAPSHOT_TIMEOUT",
	/** 429 — a snapshot limit was reached; `details` is an `APISnapshotRateLimitedDetails` and the `Retry-After` header carries `details.retry_after`. */
	SNAPSHOT_RATE_LIMITED: "SNAPSHOT_RATE_LIMITED",
	SNAPSHOT_TYPE_MISMATCH: "SNAPSHOT_TYPE_MISMATCH",
	/** 413 — the content of the resource is above what a snapshot of it can hold; `details` is an `APISnapshotTooLargeDetails`. */
	SNAPSHOT_TOO_LARGE: "SNAPSHOT_TOO_LARGE",
	SNAPSHOT_VERSION_NEWER: "SNAPSHOT_VERSION_NEWER",
	SOURCE_CONFLICT: "SOURCE_CONFLICT",
	SOURCE_REQUIRED: "SOURCE_REQUIRED",
	STORAGE_ABOVE_NEW_LIMIT: "STORAGE_ABOVE_NEW_LIMIT",
	SUBDOMAIN_CHANGE_RATE_LIMITED: "SUBDOMAIN_CHANGE_RATE_LIMITED",
	SUBDOMAIN_FORBIDDEN: "SUBDOMAIN_FORBIDDEN",
	SUBDOMAIN_TAKEN: "SUBDOMAIN_TAKEN",
	/** 400 — the CPF or CNPJ is not valid. */
	TAX_ID_INVALID: "TAX_ID_INVALID",
	TYPE_MISMATCH: "TYPE_MISMATCH",
	USER_LIMITS_NOT_FOUND: "USER_LIMITS_NOT_FOUND",
	USER_NOT_FOUND: "USER_NOT_FOUND",
	USER_NOT_IN_WORKSPACE: "USER_NOT_IN_WORKSPACE",
	DATABASE_BANNED: "DATABASE_BANNED",
	VALIDATION_ERROR: "VALIDATION_ERROR",
	ZIP_TOO_LARGE: "ZIP_TOO_LARGE",
	ZIP_TOO_SMALL: "ZIP_TOO_SMALL",
	STORAGE_FULL: "STORAGE_FULL",
	TARGET_IS_DIRECTORY: "TARGET_IS_DIRECTORY",
	...WORKSPACE_ERROR_CODES,
	...TEMPLATE_ERROR_CODES,
	...STACK_ERROR_CODES,
	...ANALYTICS_ERROR_CODES,
	...REFERRAL_ERROR_CODES,
} as const;

export const APIErrorCode = API_ERROR_CODES;

export type APIErrorCode = (typeof API_ERROR_CODES)[keyof typeof API_ERROR_CODES];
