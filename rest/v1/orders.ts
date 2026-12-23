import type { APIOrderCardPayment, APIOrderCouponPreview, APIOrderCreateResponse, APIOrderListItem, APIOrderPixPayment, APIOrderQuote, APIOrderReceipt, APIOrderStatus, APIPayload, BillingMonths, OrderProvider, OrderType, PlanName } from "../../v1";

/**
 * A missing `plan` or `months` returns 400 `MISSING_PLAN_OR_MONTHS`.
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export interface RESTPostAPIOrderCreateBody {
	plan: string;
	/** 1, 3, 6 or 12. Anything else returns 400 `INVALID_MONTHS`. */
	months: BillingMonths;
	coupon?: string;
	/** Defaults to `"purchase"`. */
	type?: OrderType;
	source?: string;
	/** Dashboard session only. Ignored with an API key (the balance is never used). */
	use_referral_balance?: boolean;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export type RESTPostAPIOrderCreateResponse = APIPayload<APIOrderCreateResponse>;

/**
 * `POST /v1/orders/coupon-preview` — Dashboard session only. Checks a coupon against a plan and
 * period for the signed-in account without creating an order or using the coupon. Fails with 400
 * `INVALID_PAYLOAD`, 400 `INVALID_PLAN`, 400 `INVALID_MONTHS` and the `COUPON_*` codes that
 * `POST /v1/orders` returns for the same coupon.
 */
export interface RESTPostAPIOrderCouponPreviewBody {
	coupon: string;
	plan: string;
	/** 1, 3, 6 or 12. */
	months: BillingMonths;
}

/**
 * `POST /v1/orders/quote`. Prices a plan and period, with an optional coupon,
 * without creating an order or using the coupon. Accepts a Dashboard session or an API key with the
 * `billing:read` scope. Fails with 400 `INVALID_PLAN`, 400 `INVALID_MONTHS`,
 * 400 `PLAN_NOT_FOR_SALE` and the `COUPON_*` codes that `POST /v1/orders` returns for the same coupon.
 * For an upgrade of an account whose current period was paid by Pix or card and has more than 14 days left,
 * the quote charges only the difference and fills `proration` (see `APIOrderProration`).
 */
export interface RESTPostAPIOrderQuoteBody {
	plan: PlanName;
	months: BillingMonths;
	coupon?: string;
	/** Dashboard session only. Ignored with an API key (the balance is never used). */
	use_referral_balance?: boolean;
}

export type RESTPostAPIOrderQuoteResponse = APIPayload<APIOrderQuote>;

export type RESTPostAPIOrderCouponPreviewResponse = APIPayload<APIOrderCouponPreview>;

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/order-status
 */
export type RESTGetAPIOrderStatusResponse = APIPayload<APIOrderStatus>;

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/list-orders
 */
export interface RESTGetAPIOrderListQuery {
	provider?: OrderProvider;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/list-orders
 */
export type RESTGetAPIOrderListResponse = APIPayload<APIOrderListItem[]>;

/**
 * `GET /v1/orders/:orderId/receipt`. Dashboard session only. `ORDER_RECEIPT_UNAVAILABLE` when the
 * order has no receipt (`has_receipt: false`).
 */
export type RESTGetAPIOrderReceiptResponse = APIPayload<APIOrderReceipt>;

/**
 * `POST /v1/orders/:orderId/initiate/pix`. Calling it again returns the same QR code while it is valid;
 * it expires with the order (`expires_at`).
 * Fails with 404 `ORDER_NOT_FOUND`, 400 `ORDER_NOT_PAYABLE` when the order is paid, cancelled or expired, 400 `COUPON_PAYMENT_METHOD`
 * when the order's coupon excludes PIX, 409 `ORDER_NOT_PAYABLE` while a card payment of the order is
 * being confirmed, 400 `PAYMENT_METHOD_UNAVAILABLE` when online payments are not available, 400
 * `INVALID_PARAMS` for a malformed `orderId`, 429 `RATE_LIMIT_EXCEEDED` while another payment of the
 * account is being started, and 503 `PAYMENT_PROVIDER_UNAVAILABLE` (with `Retry-After`) when the PIX cannot be
 * issued right now; the order stays open, so try again.
 * Starting a PIX cancels a card payment of the same order that was not completed.
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/initiate-pix
 */
export type RESTPostAPIOrderPixPaymentResponse = APIPayload<APIOrderPixPayment>;

/** `POST /v1/orders/:orderId/pay/card` — Dashboard session only. */
export interface RESTPostAPIOrderCardPaymentBody {
	/** Saved card (`GET /v1/users/me/cards`). */
	card_id: string;
}

/**
 * `POST /v1/orders/:orderId/pay/card` — Dashboard session only. Charges a saved card. Paying by card
 * keeps the plan renewing automatically on the default card.
 * Fails with 403 `WEBSITE_ONLY` for API keys, 400 `INVALID_PARAMS` for a malformed `orderId`, 400
 * `INVALID_PAYLOAD` without a `card_id`, 404 `ORDER_NOT_FOUND`, 404 `CARD_NOT_FOUND`, 400 `ORDER_NOT_PAYABLE` when the order is paid, cancelled or expired,
 * 400 `COUPON_PAYMENT_METHOD` when the order's
 * coupon excludes card, 400 `PAYMENT_METHOD_UNAVAILABLE` when card payments are not available,
 * 402 `CARD_DECLINED` when the bank refuses the charge, 409 `ORDER_NOT_PAYABLE` while a PIX payment of
 * the order is being confirmed, 409 `OPERATION_IN_PROGRESS` (with `Retry-After`, in seconds, and no `details`) while an earlier card
 * payment of the order is still being confirmed: try again after that time, 429 `RATE_LIMIT_EXCEEDED` while another payment of the account is
 * being started, 429 `CARD_ATTEMPTS_LOCKED` after too many declined card attempts (`APICardAttemptsLockedDetails`), and
 * 503 `PAYMENT_PROVIDER_UNAVAILABLE` (with `Retry-After`) when the charge cannot be made right now; nothing was charged.
 */
export type RESTPostAPIOrderCardPaymentResponse = APIPayload<APIOrderCardPayment>;
