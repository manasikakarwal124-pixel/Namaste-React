import { useState } from "react";
import { Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { useCart } from "../utils/CartContext";
import { loadRazorpay } from "../utils/loadRazorpay";

const rupee = (n) => `₹${Number.isInteger(n) ? n : n.toFixed(2)}`;

/* ================= STYLES ================= */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(22px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  max-width: 1050px;
  margin: 0 auto;
  padding: 28px 22px 80px;
`;

const Heading = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: 40px;
  font-weight: 800;
  color: #1f4d3a;
  margin-bottom: 6px;
`;

const Sub = styled.p`
  color: #6b3f17;
  margin-bottom: 26px;
  font-weight: 500;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 26px;
  align-items: start;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  background: #fffaf0;
  border: 1px solid #e4ebd0;
  border-radius: 24px;
  padding: 14px;
  margin-bottom: 14px;
  box-shadow: 0 6px 18px rgba(107, 63, 23, 0.08);
  animation: ${fadeUp} 0.4s ease both;
`;

const Thumb = styled.div`
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  border-radius: 18px;
  background: #e4ebd0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;

  h4 {
    color: #6b3f17;
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  p {
    font-size: 12px;
    color: #8a7a64;
    margin: 2px 0 6px;
  }

  b {
    color: #1f4d3a;
  }
`;

const Stepper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  background: #1f4d3a;
  color: #fbf3e0;
  border-radius: 14px;
  padding: 4px 8px;

  button {
    border: none;
    background: transparent;
    color: #fbf3e0;
    font-size: 19px;
    font-weight: 700;
    width: 22px;
    cursor: pointer;
  }

  b {
    min-width: 16px;
    text-align: center;
    font-size: 14px;
    color: #fbf3e0;
  }
`;

const Del = styled.button`
  border: none;
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  opacity: 0.7;

  &:hover {
    opacity: 1;
  }
`;

const FormCard = styled.div`
  background: #fffaf0;
  border: 1px solid #e4ebd0;
  border-radius: 24px;
  padding: 22px;
  margin: 22px 0 14px;
  box-shadow: 0 6px 18px rgba(107, 63, 23, 0.08);

  h3 {
    font-family: "Playfair Display", serif;
    color: #1f4d3a;
    font-size: 22px;
    margin-bottom: 14px;
  }
`;

const Field = styled.div`
  margin-bottom: 14px;

  label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: #1f4d3a;
    margin-bottom: 6px;
  }

  input,
  textarea {
    width: 100%;
    padding: 12px 16px;
    border-radius: 16px;
    border: 2px solid ${(p) => (p.$err ? "#b42318" : "#a9bd8b")};
    background: #fff;
    color: #3a2a14;
    font-size: 14px;
    outline: none;
    resize: vertical;
  }

  input:focus,
  textarea:focus {
    border-color: #f08a4b;
  }

  small {
    color: #b42318;
    font-size: 12px;
  }
`;

const Bill = styled.aside`
  position: sticky;
  top: 100px;
  background: #e4ebd0;
  border-radius: 28px;
  padding: 24px;
  box-shadow: 0 10px 26px rgba(107, 63, 23, 0.14);

  h3 {
    font-family: "Playfair Display", serif;
    font-size: 24px;
    color: #1f4d3a;
    margin-bottom: 16px;
  }
`;

const Line = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  color: ${(p) => (p.$green ? "#2e9e5b" : "#5a4630")};
  font-weight: ${(p) => (p.$bold ? 700 : 500)};

  ${(p) =>
    p.$bold &&
    `
    border-top: 2px dashed #a9bd8b;
    padding-top: 14px;
    margin-top: 6px;
    font-size: 18px;
    color: #1f4d3a;
  `}
`;

const CouponRow = styled.div`
  display: flex;
  gap: 8px;
  margin: 14px 0 6px;

  input {
    flex: 1;
    min-width: 0;
    padding: 10px 14px;
    border-radius: 999px;
    border: 2px solid #a9bd8b;
    background: #fffaf0;
    outline: none;
    text-transform: uppercase;
    font-size: 13px;
  }
`;

const Btn = styled.button`
  border: none;
  border-radius: 999px;
  padding: 11px 22px;
  background: ${(p) => (p.$main ? "linear-gradient(135deg, #1f4d3a, #2e6b50)" : "#6b3f17")};
  color: #fbf3e0;
  font-weight: 600;
  font-size: ${(p) => (p.$main ? "16px" : "13px")};
  width: ${(p) => (p.$main ? "100%" : "auto")};
  margin-top: ${(p) => (p.$main ? "16px" : "0")};
  cursor: pointer;
  transition: 0.3s;

  &:hover:not(:disabled) {
    background: #f08a4b;
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

const Note = styled.p`
  font-size: 12px;
  margin-bottom: 8px;
  color: ${(p) => (p.$ok ? "#2e9e5b" : "#b42318")};
`;

const PayError = styled.div`
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #fde8e6;
  color: #b42318;
  font-size: 13px;
  font-weight: 500;
`;

const Secure = styled.p`
  margin-top: 14px;
  text-align: center;
  font-size: 12px;
  color: #5a4630;
  line-height: 1.5;
`;

const Center = styled.div`
  text-align: center;
  padding: 60px 20px;
  background: #fffaf0;
  border-radius: 32px;
  border: 1px solid #e4ebd0;
  animation: ${fadeUp} 0.5s ease both;

  .big {
    font-size: 72px;
  }

  h2 {
    font-family: "Playfair Display", serif;
    color: #1f4d3a;
    font-size: 30px;
    margin: 10px 0;
  }

  p {
    color: #5a4630;
    margin-bottom: 20px;
    line-height: 1.7;
  }

  a {
    display: inline-block;
    margin: 6px;
    padding: 12px 26px;
    border-radius: 999px;
    background: #6b3f17;
    color: #fbf3e0;
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
  }

  a:hover {
    background: #f08a4b;
  }
`;

/* ================= COMPONENT ================= */

const Cart = () => {
  const { cart, addItem, removeItem, deleteItem, clearCart, cartCount, cartTotal } =
    useCart();

  const [code, setCode] = useState("");
  const [couponOn, setCouponOn] = useState(false);
  const [couponMsg, setCouponMsg] = useState({ ok: false, text: "" });

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});

  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [order, setOrder] = useState(null);

  const items = Object.values(cart);
  const isGrocery = items[0]?.source === "instamart";

  const itemTotal = cartTotal;
  const delivery = itemTotal === 0 || itemTotal >= 299 ? 0 : 40;
  const taxes = Math.round(itemTotal * 0.05);
  const discount = couponOn ? Math.min(Math.round(itemTotal * 0.1), 100) : 0;
  const grand = itemTotal + delivery + taxes - discount;

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: "" }));
  };

  const applyCoupon = () => {
    if (code.trim().toUpperCase() === "FOODVILLA10") {
      setCouponOn(true);
      setCouponMsg({ ok: true, text: "Coupon applied: 10% off (max ₹100)" });
    } else {
      setCouponOn(false);
      setCouponMsg({ ok: false, text: "Invalid coupon code" });
    }
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = "Enter your full name";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      er.phone = "Enter a valid 10-digit mobile number";
    if (form.address.trim().length < 10)
      er.address = "Enter your full delivery address";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const pay = async () => {
    if (paying || !validate()) return;

    setPaying(true);
    setPayError("");

    // snapshot, because the cart is cleared after a successful payment
    const snapshot = {
      count: cartCount,
      total: grand,
      name: form.name.trim(),
      address: form.address.trim(),
      eta: isGrocery ? "10–15 mins" : "30–40 mins",
    };

    try {
      // 1. load Razorpay's checkout script
      const loaded = await loadRazorpay();
      if (!loaded) {
        throw new Error("Couldn't load the payment window. Check your internet and try again.");
      }

      // 2. ask OUR server to create the order
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: grand }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.orderId) {
        throw new Error(data.error || "Could not start the payment. Please try again.");
      }

      // 3. open the payment popup
      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        order_id: data.orderId,
        name: "FoodVilla",
        description: `${snapshot.count} item(s)`,
        prefill: { name: snapshot.name, contact: form.phone.trim() },
        theme: { color: "#1f4d3a" },
        modal: { ondismiss: () => setPaying(false) },

        // 4. payment done in the popup -> verify it on OUR server
        handler: async (response) => {
          try {
            const v = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const vd = await v.json().catch(() => ({}));

            if (!v.ok || !vd.verified) {
              throw new Error(
                "We couldn't verify your payment. If money was deducted, it will be refunded automatically."
              );
            }

            setOrder({
              ...snapshot,
              orderId: data.orderId,
              paymentId: response.razorpay_payment_id,
            });
            clearCart();
            setCouponOn(false);
            setCode("");
            setCouponMsg({ ok: false, text: "" });
          } catch (err) {
            setPayError(err.message);
          } finally {
            setPaying(false);
          }
        },
      });

      rzp.on("payment.failed", (r) => {
        setPayError(
          (r && r.error && r.error.description) ||
            "Payment failed. Please try again."
        );
        setPaying(false);
      });

      rzp.open();
    } catch (err) {
      console.error("Payment error:", err);
      setPayError(err.message || "Something went wrong. Please try again.");
      setPaying(false);
    }
  };

  /* ---------- success ---------- */
  if (order) {
    return (
      <Page>
        <Center>
          <div className="big">🎉</div>
          <h2>Payment successful!</h2>
          <p>
            Thank you, <b>{order.name}</b>.<br />
            {order.count} items • {rupee(order.total)} paid
            <br />
            Arriving in about <b>{order.eta}</b> at:
            <br />
            {order.address}
            <br />
            <small>
              Order: {order.orderId} • Payment: {order.paymentId}
            </small>
          </p>
          <Link to="/">Order more food</Link>
          <Link to="/grocery">Shop groceries</Link>
        </Center>
      </Page>
    );
  }

  /* ---------- empty ---------- */
  if (items.length === 0) {
    return (
      <Page>
        <Center>
          <div className="big">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add something tasty and it will show up here.</p>
          <Link to="/">Browse restaurants</Link>
          <Link to="/grocery">Shop groceries</Link>
        </Center>
      </Page>
    );
  }

  /* ---------- cart ---------- */
  return (
    <Page>
      <Heading>Your Cart</Heading>
      <Sub>
        From {items[0].sourceName} • {cartCount} {cartCount === 1 ? "item" : "items"}
      </Sub>

      <Layout>
        <div>
          {items.map((it) => (
            <Item key={it.id}>
              <Thumb>
                {it.image ? <img src={it.image} alt={it.name} /> : it.emoji || "🍽️"}
              </Thumb>

              <Info>
                <h4>{it.name}</h4>
                <p>
                  {it.unit ? `${it.unit} • ` : ""}
                  {rupee(it.price)} each
                </p>
                <b>{rupee(it.price * it.qty)}</b>
              </Info>

              <Stepper>
                <button onClick={() => removeItem(it.id)}>−</button>
                <b>{it.qty}</b>
                <button onClick={() => addItem(it)}>+</button>
              </Stepper>

              <Del onClick={() => deleteItem(it.id)} title="Remove">
                🗑️
              </Del>
            </Item>
          ))}

          <Btn onClick={clearCart} disabled={paying}>
            Clear cart
          </Btn>

          <FormCard>
            <h3>Delivery details</h3>

            <Field $err={!!errors.name}>
              <label>Full name</label>
              <input
                value={form.name}
                onChange={setField("name")}
                placeholder="e.g. Mansi Kakarwal"
              />
              {errors.name && <small>{errors.name}</small>}
            </Field>

            <Field $err={!!errors.phone}>
              <label>Mobile number</label>
              <input
                value={form.phone}
                onChange={setField("phone")}
                placeholder="10-digit number"
                inputMode="numeric"
                maxLength={10}
              />
              {errors.phone && <small>{errors.phone}</small>}
            </Field>

            <Field $err={!!errors.address}>
              <label>Delivery address</label>
              <textarea
                rows={3}
                value={form.address}
                onChange={setField("address")}
                placeholder="House no, street, area, city, pincode"
              />
              {errors.address && <small>{errors.address}</small>}
            </Field>
          </FormCard>
        </div>

        <Bill>
          <h3>Bill details</h3>

          <Line>
            <span>Item total</span>
            <span>{rupee(itemTotal)}</span>
          </Line>
          <Line>
            <span>Delivery fee</span>
            <span>{delivery === 0 ? "FREE" : rupee(delivery)}</span>
          </Line>
          <Line>
            <span>Taxes (5%)</span>
            <span>{rupee(taxes)}</span>
          </Line>
          {discount > 0 && (
            <Line $green>
              <span>Coupon discount</span>
              <span>− {rupee(discount)}</span>
            </Line>
          )}
          <Line $bold>
            <span>To pay</span>
            <span>{rupee(grand)}</span>
          </Line>

          <CouponRow>
            <input
              placeholder="Coupon (try FOODVILLA10)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={paying}
            />
            <Btn onClick={applyCoupon} disabled={paying}>
              Apply
            </Btn>
          </CouponRow>
          {couponMsg.text && <Note $ok={couponMsg.ok}>{couponMsg.text}</Note>}

          <Btn $main onClick={pay} disabled={paying}>
            {paying ? "Processing..." : `Pay ${rupee(grand)} securely`}
          </Btn>

          {payError && <PayError>{payError}</PayError>}

          <Secure>
            🔒 Payments are processed by Razorpay.
            <br />
            Test mode: use UPI ID <b>success@razorpay</b>. No real money is charged.
          </Secure>
        </Bill>
      </Layout>
    </Page>
  );
};

export default Cart;