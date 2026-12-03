import type { APIPayload, APIResourceMove, APIResourceMovePreview, RESTAPIWorkspaceQuery, RegionId } from "../../v1";

/** `GET /v1/apps/:id/moves/preview` and `GET /v1/databases/:id/moves/preview`. Dashboard session only. */
export interface RESTGetAPIResourceMovePreviewQuery extends RESTAPIWorkspaceQuery {
	/** Destination region. */
	region: RegionId;
}

/** `GET .../moves/preview` — what would change if the resource moved to `region`. Dashboard session only. */
export type RESTGetAPIResourceMovePreviewResponse = APIPayload<APIResourceMovePreview>;

/** `POST /v1/apps/:id/moves` and `POST /v1/databases/:id/moves`. Dashboard session only. */
export interface RESTPostAPIResourceMoveJSONBody {
	/** Destination region. Other fields are refused with `400 VALIDATION_ERROR`. */
	region: RegionId;
}

/**
 * `POST .../moves` — `202`: the move was accepted and runs in the background; follow it on `GET .../moves/:move_id`
 * (`move_job_id` on the resource status). Dashboard session only.
 */
export type RESTPostAPIResourceMoveResponse = APIPayload<APIResourceMove>;

/** `GET /v1/apps/:id/moves` and `GET /v1/databases/:id/moves`. Readable with API keys (`apps:read` / `databases:read`). */
export interface RESTGetAPIResourceMovesQuery extends RESTAPIWorkspaceQuery {
	/** Maximum number of moves, from 1 to 20. Default 5. Outside that range the response is `400 VALIDATION_ERROR`. */
	limit?: number;
}

/** `GET .../moves` — moves of one resource, most recent first. */
export type RESTGetAPIResourceMovesResponse = APIPayload<APIResourceMove[]>;

/** `GET .../moves/:move_id` — `progress` is set while `running`. `404 MOVE_NOT_FOUND` when the move is not of this resource. Readable with API keys. */
export type RESTGetAPIResourceMoveResponse = APIPayload<APIResourceMove>;

/** `DELETE .../moves/:move_id` — cancels a move that is still `queued`; later it is `409 MOVE_NOT_CANCELABLE`. Dashboard session only. */
export type RESTDeleteAPIResourceMoveResponse = APIPayload<APIResourceMove>;
