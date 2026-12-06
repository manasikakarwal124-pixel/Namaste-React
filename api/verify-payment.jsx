// POST /api/verify-payment
// body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
// Confirms the payment is genuine: HMAC-SHA256(order_id|payment_id, key_secret)
const crypto = require("crypto");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ verified: false, error: "Method not allowed" });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  const body = req.body || {};
  const orderId = body.razorpay_order_id;
  const paymentId = body.razorpay_payment_id;
  const signature = body.razorpay_signature;

  if (!secret || !orderId || !paymentId || !signature) {
    return res.status(400).json({ verified: false, error: "Missing payment details" });
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature));

  // timingSafeEqual avoids leaking information through response time
  const ok = a.length === b.length && crypto.timingSafeEqual(a, b);

  return res.status(ok ? 200 : 400).json({ verified: ok });
};