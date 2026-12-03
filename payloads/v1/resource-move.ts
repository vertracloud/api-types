import type { APIDatabaseClientVariableWithOldHost, APIErrorCode, ISODateString, RegionId, SnowFlake } from "../../v1";

/**
 * State of a region move. `queued` waits to start, `running` is in progress (see `phase`), `ready` finished, `rolled_back`
 * failed and the resource is back where it was, `failed` could not finish nor go back on its own, `canceled` was canceled while `queued`.
 */
export type ResourceMoveStatus = "queued" | "running" | "ready" | "rolled_back" | "failed" | "canceled";
export const ResourceMoveStatus = {
	QUEUED: "queued",
	RUNNING: "running",
	READY: "ready",
	ROLLED_BACK: "rolled_back",
	FAILED: "failed",
	CANCELED: "canceled",
} as const;

/** Step of a region move that is `running`. */
export type ResourceMovePhase = "queued" | "stopping" | "copying" | "preparing" | "restoring" | "switching" | "starting" | "cleaning" | "rolling_back";
export const ResourceMovePhase = {
	QUEUED: "queued",
	STOPPING: "stopping",
	COPYING: "copying",
	PREPARING: "preparing",
	RESTORING: "restoring",
	SWITCHING: "switching",
	STARTING: "starting",
	CLEANING: "cleaning",
	ROLLING_BACK: "rolling_back",
} as const;

/** Kind of resource a region move acts on. */
export type ResourceMoveResourceType = "app" | "database";
export const ResourceMoveResourceType = {
	APP: "app",
	DATABASE: "database",
} as const;

/** Who asked for a region move: `user` (the account) or `platform` (our team). */
export type ResourceMoveOrigin = "user" | "platform";
export const ResourceMoveOrigin = {
	USER: "user",
	PLATFORM: "platform",
} as const;

/** Progress of a region move that is `running`. */
export interface APIResourceMoveProgress {
	/** From 0 to 99 while running. */
	percent: number;
	/** Bytes already transferred in the current phase. Omitted when the phase has no byte count. */
	done_bytes?: number;
	/** Bytes to transfer in the current phase. Omitted when unknown; show an indeterminate bar. */
	total_bytes?: number;
	/** Estimated seconds left. Omitted when unknown. */
	eta_seconds?: number;
}

/** What a finished region move changed for the client. */
export interface APIResourceMoveResult {
	/** The new address of the application. Applications only, when it changed. */
	address?: string;
	/** The new address of the database. Databases only, when it changed. */
	host?: string;
	/** The new port of the database. Databases only, when it changed. */
	port?: number;
	/** Your own application variables that still contain the previous host or port of the database. */
	client_variables_with_old_host?: APIDatabaseClientVariableWithOldHost[];
	/** Applications of connected stacks that must restart to read the new connection data. */
	apps_to_restart?: SnowFlake[];
}

/**
 * A move of an application or database to another region. Requested from the dashboard; readable with API keys.
 * `from_region` and `to_region` are equal when our team moved the resource inside its region.
 */
export interface APIResourceMove {
	id: SnowFlake;
	resource_id: SnowFlake;
	resource_type: ResourceMoveResourceType;
	origin: ResourceMoveOrigin;
	from_region: RegionId;
	to_region: RegionId;
	status: ResourceMoveStatus;
	phase: ResourceMovePhase;
	/** Only while `status` is `running`. */
	progress?: APIResourceMoveProgress;
	/** Why the move ended in `rolled_back` or `failed`; a stable English sentinel the client translates: `MOVE_FAILED`, `MOVE_TARGET_UNAVAILABLE`, `MOVE_START_FAILED`, `MOVE_TIMEOUT`, `MOVE_STOPPED_AT_TARGET`, `SNAPSHOT_TOO_LARGE`, `SNAPSHOT_EXCEEDS_STORAGE` or `SNAPSHOT_CORRUPTED`. */
	reason?: APIErrorCode;
	created_at: ISODateString;
	started_at?: ISODateString;
	finished_at?: ISODateString;
	/** Seconds the resource was out of service, once the move finished. */
	downtime_seconds?: number;
	/** Only when `status` is `ready`. */
	result?: APIResourceMoveResult;
}

/** A reason a region move would be refused right now. Dashboard session only. */
export interface APIResourceMoveBlocker {
	code: APIErrorCode;
	details?: Record<string, unknown>;
}

/** Range of the estimated time out of service, in seconds. Dashboard session only. */
export interface APIResourceMoveDowntimeEstimate {
	min: number;
	max: number;
}

/** Consequences of moving a database, as the preview shows them. Dashboard session only. */
export interface APIResourceMoveDatabasePreview {
	host_changes: boolean;
	port_changes: boolean;
	certificate_changes: boolean;
	/** Your own application variables that contain the current host or port and would need an update. */
	client_variables_with_old_host: APIDatabaseClientVariableWithOldHost[];
}

/** What would happen if the resource moved to `to_region` (`GET .../moves/preview`). Dashboard session only. */
export interface APIResourceMovePreview {
	resource_id: SnowFlake;
	resource_type: ResourceMoveResourceType;
	from_region: RegionId;
	to_region: RegionId;
	/** New addresses the application would have; the current one is the `subdomain` of the application. Empty when none changes. */
	address_changes: string[];
	/** Only for databases. */
	database?: APIResourceMoveDatabasePreview;
	/** `true`: the outbound IP address of the application changes. */
	outbound_ip_changes: boolean;
	/** Estimated bytes to copy. */
	data_bytes: number;
	estimated_downtime_seconds: APIResourceMoveDowntimeEstimate;
	/** Moves still allowed for this resource in the current 24 hours. */
	moves_left: number;
	/** Seconds until a move is allowed again. Only when `moves_left` is `0`. */
	retry_after?: number;
	/** Reasons the move would be refused now. Empty when it can start. */
	blockers: APIResourceMoveBlocker[];
}
