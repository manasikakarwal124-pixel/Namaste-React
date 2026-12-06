// POST /api/create-order   body: { amount: <rupees> }
// Creates a Razorpay Order on the SERVER (the secret key never reaches the browser).
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(500).json({ error: "Payment gateway is not configured" });
  }

  const rupees = Number(req.body && req.body.amount);

  // sanity limits so nobody can create absurd orders
  if (!Number.isFinite(rupees) || rupees < 1 || rupees > 50000) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  const amount = Math.round(rupees * 100); // Razorpay wants paise

  try {
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      },
      body: JSON.stringify({
        amount,
        currency: "INR",
        receipt: "fv_" + Date.now(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: (data && data.error && data.error.description) || "Could not create order",
      });
    }

    return res.status(200).json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId, // public key: safe to send to the browser
    });
  } catch (err) {
    return res.status(502).json({ error: "Payment gateway unreachable" });
  }
};