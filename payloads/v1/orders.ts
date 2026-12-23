import type { BillingMonths, ISODateString, PlanName } from "../../v1";

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export type OrderStatus = "unpaid" | "paid" | "cancelled" | "expired";
export const OrderStatus = {
	UNPAID: "unpaid",
	PAID: "paid",
	CANCELLED: "cancelled",
	EXPIRED: "expired",
} as const;

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export type OrderType = "purchase" | "renew" | "upgrade";
export const OrderType = {
	PURCHASE: "purchase",
	RENEW: "renew",
	UPGRADE: "upgrade",
} as const;

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export type OrderProvider = "pix" | "card" | "redeem_code";
export const OrderProvider = {
	PIX: "pix",
	CARD: "card",
	REDEEM_CODE: "redeem_code",
} as const;

/**
 * Which discount an order or quote applied: the coupon sent with the request or the first-purchase
 * referral discount.
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export type OrderDiscountSource = "coupon" | "referral";
export const OrderDiscountSource = {
	COUPON: "coupon",
	REFERRAL: "referral",
} as const;

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export interface APIOrderCreateResponse {
	id: string;
	code: string | null;
	/** Usually `"unpaid"`; `"paid"` right away when a coupon brings the price to zero. */
	status: OrderStatus;
	plan: string;
	/** Duration in days. */
	duration: number;
	discount: APIOrderDiscount;
	/** Final price, after the discount. */
	price: number;
	/** Referral balance used on the order, in BRL. `0` when none was used. The balance is already subtracted from `price`. */
	referral_balance_amount: number;
	expires_at: ISODateString | null;
	/**
	 * Payment methods the order accepts. A coupon restricted to one method narrows the list; otherwise
	 * `["pix", "card"]` when card payments are available, `["pix"]` when not.
	 * Starting a payment with a method outside the list returns 400 `COUPON_PAYMENT_METHOD`.
	 */
	allowed_payment_methods: OrderProvider[];
	/** Same as {@link APIOrderQuote.proration}; `duration` is then the days left in the cycle. */
	proration?: APIOrderProration | null;
}

/**
 * Price an order would have with a coupon, without creating the order or using the coupon.
 * Prices already include the billing-period discount (see `GET /v1/plans` for the discounts).
 */
export interface APIOrderCouponPreview {
	/** The coupon code as registered. */
	coupon: string;
	/** Price for the plan and period before the coupon. */
	price_before_discount: number;
	discount_amount: number;
	/** Final price with the coupon. */
	price: number;
	/** Payment methods the coupon allows, same rule as `APIOrderCreateResponse.allowed_payment_methods`. */
	allowed_payment_methods: OrderProvider[];
}

/**
 * Upgrade that charges only the price difference for the days left in the current billing cycle. The
 * expiration date does not change, and the next renewal is on the new plan, in the same cycle.
 * Applies when the account has an active plan whose current period was paid by Pix or card and has more
 * than 14 days left; otherwise the upgrade is priced as a regular purchase and this field is `null`. A coupon applies to the difference with its
 * usual rules (plan, period = `cycle_months`, payment method); the first-purchase referral discount does
 * not apply; the referral balance does. Amounts are in BRL.
 */
export interface APIOrderProration {
	/** Plan the account is on before the upgrade. */
	current_plan: PlanName;
	/** Billing cycle of the account, in months. `months` of the quote and the next renewal follow it. */
	cycle_months: BillingMonths;
	/** Days left until `expires_at`, with two decimals. */
	remaining_days: number;
	/** Current expiration date, kept by the upgrade (ISO 8601). */
	expires_at: ISODateString;
	/** Price of the next renewal on the new plan, for `cycle_months`, before any coupon. */
	renewal_price: number;
}

/**
 * Price of a plan for a period, with the period discount and an optional coupon applied. Amounts are in BRL.
 */
export interface APIOrderQuote {
	plan: PlanName;
	months: BillingMonths;
	/** Monthly list price times the months, before any discount. */
	list_price: number;
	period_discount_percent: number;
	/** `null` when no coupon was sent, or when the referral discount won over it (see `discount_source`). */
	coupon: { code: string; discount: number } | null;
	/**
	 * Amount of the first-purchase referral discount, in BRL, present even when a coupon wins over it
	 * (the two never add up: the larger one applies). `null` when the account has no referral discount
	 * available for this order.
	 */
	referral_discount: number | null;
	/** Referral balance the order would use, in BRL, already subtracted from `total`. `0` unless `use_referral_balance` was `true` and the account has available balance. */
	referral_balance_applied: number;
	/** Which discount was applied: the coupon or the referral discount. `null` when neither was. */
	discount_source: OrderDiscountSource | null;
	/**
	 * Charge for the Blob storage above the quota of the quoted plan, in BRL, already included in `total`. No
	 * discount and no referral balance applies to it. `0` or absent when there is nothing to charge.
	 */
	blob_overage?: number;
	/** Final price, after the discount and the referral balance, with `blob_overage` included. */
	total: number;
	/** `true` when the quote uses the price the account already paid for its previous plan. */
	legacy_price: boolean;
	/** Until when the legacy price applies. `null` when `legacy_price` is `false`. */
	legacy_price_until: ISODateString | null;
	payment_methods: ("pix" | "card")[];
	/**
	 * Present when the upgrade charges only the difference: `total` is the difference, `months` is the
	 * account's cycle (the `months` sent is ignored), a coupon is applied to the difference and
	 * `referral_discount` is `null`.
	 * `null` or absent for a regular purchase.
	 */
	proration?: APIOrderProration | null;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/create-order
 */
export interface APIOrderDiscount {
	/** `null` when no coupon was applied. */
	percent: number | null;
	coupon: string | null;
	/** Which discount `percent` comes from. `null` when no discount was applied. */
	source: OrderDiscountSource | null;
	/** Price before the discount. */
	price: number;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/order-status
 */
export interface APIOrderStatus {
	id: string;
	status: OrderStatus;
	price: number;
	related_to: { plan: { name: string; months: number } };
	/** Same semantics as in {@link APIOrderCreateResponse.allowed_payment_methods}. */
	allowed_payment_methods: OrderProvider[];
	/** When the order (invoice) expires if unpaid (ISO 8601). */
	expires_at: ISODateString | null;
	/** `true` for an upgrade that charges only the difference (see {@link APIOrderProration}). */
	prorated?: boolean;
}

/**
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/list-orders
 */
export interface APIOrderListItem {
	id: string;
	status: OrderStatus;
	price: number;
	provider: OrderProvider;
	type: OrderType;
	related_to: { plan: { name: string; duration: number; months: number } };
	created_at: ISODateString;
	paid_at: ISODateString | null;
	/** A payment receipt exists for this order (`GET /v1/orders/:orderId/receipt`). */
	has_receipt: boolean;
	/** `true` for an upgrade that charges only the difference (see {@link APIOrderProration}). */
	prorated?: boolean;
}

/**
 * Payment receipt of a paid order (`GET /v1/orders/:orderId/receipt`). Dashboard session only.
 */
export interface APIOrderReceipt {
	/** Public page of the receipt, hosted by the payment processor. */
	url: string;
}

/**
 * PIX charge of an order (`POST /v1/orders/:orderId/initiate/pix`).
 * @see https://docs.vertracloud.app/api-reference/endpoint/billing/initiate-pix
 */
export interface APIOrderPixPayment {
	/** Amount charged, in BRL. */
	transaction_amount: number;
	external_reference: string | null;
	txid: string;
	qrcode: { copy: string | null; base64: string | null };
	/** When this Pix QR code stops being payable (ISO 8601). A new QR can be requested for the same order while the order itself is still open. */
	expires_at: ISODateString | null;
}

/**
 * Card charge of an order (`POST /v1/orders/:orderId/pay/card`). Dashboard session only.
 * - `succeeded`: paid; the plan is delivered in a few seconds.
 * - `requires_action`: the bank asks the customer to confirm (3-D Secure) in the browser with `client_secret`.
 * - `processing`: the bank is still confirming; poll the order status.
 */
export interface APIOrderCardPayment {
	client_secret: string;
	status: OrderCardPaymentStatus;
}

export type OrderCardPaymentStatus = "succeeded" | "requires_action" | "processing";
export const OrderCardPaymentStatus = {
	SUCCEEDED: "succeeded",
	REQUIRES_ACTION: "requires_action",
	PROCESSING: "processing",
} as const;
