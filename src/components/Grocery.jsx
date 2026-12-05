import { useCallback, useEffect, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import { useCart } from "../utils/CartContext";
import { CATEGORIES, fetchGroceries } from "../utils/groceryApi";

const PAGE_SIZE = 12;

/* ================= STYLES ================= */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(22px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -800px 0; }
  100% { background-position: 800px 0; }
`;

const Page = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 26px 22px 80px;
`;

const Hero = styled.section`
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #1f4d3a, #2e6b50);
  color: #fbf3e0;
  border-radius: 32px;
  padding: 34px 32px;
  margin-bottom: 24px;
  box-shadow: 0 16px 36px rgba(31, 77, 58, 0.35);

  &::after {
    content: "🛒";
    position: absolute;
    right: 28px;
    bottom: -14px;
    font-size: 120px;
    opacity: 0.25;
  }
`;

const HeroTitle = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: 38px;
  font-weight: 800;
  margin-bottom: 8px;

  span {
    color: #f08a4b;
    font-family: "Playfair Display", serif;
  }

  @media (max-width: 600px) {
    font-size: 27px;
  }
`;

const HeroSub = styled.p`
  color: #dcd3a6;
  margin-bottom: 18px;
  font-size: 15px;
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Pill = styled.span`
  padding: 7px 15px;
  border-radius: 999px;
  background: rgba(251, 243, 224, 0.16);
  font-size: 13px;
  font-weight: 600;
`;

const Bar = styled.div`
  position: sticky;
  top: 88px;
  z-index: 900;
  background: rgba(251, 243, 224, 0.93);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 14px;
  margin-bottom: 24px;
  box-shadow: 0 8px 22px rgba(107, 63, 23, 0.12);
`;

const Search = styled.input`
  width: 100%;
  padding: 12px 20px;
  border-radius: 999px;
  border: 2px solid #a9bd8b;
  background: #fffaf0;
  color: #3a2a14;
  font-size: 15px;
  outline: none;
  margin-bottom: 12px;

  &:focus {
    border-color: #f08a4b;
    box-shadow: 0 0 0 4px rgba(240, 138, 75, 0.2);
  }
`;

const Chips = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;

  &::-webkit-scrollbar {
    height: 0;
  }
`;

const Chip = styled.button`
  flex-shrink: 0;
  padding: 9px 16px;
  border-radius: 999px;
  border: 2px solid ${(p) => (p.$on ? "#1f4d3a" : "#a9bd8b")};
  background: ${(p) => (p.$on ? "#1f4d3a" : "#fffaf0")};
  color: ${(p) => (p.$on ? "#fbf3e0" : "#1f4d3a")};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Count = styled.h3`
  color: #1f4d3a;
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 18px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (max-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
`;

const Card = styled.div`
  position: relative;
  background: #fffaf0;
  border: 1px solid #e4ebd0;
  border-radius: 26px;
  padding: 14px 14px 16px;
  box-shadow: 0 6px 18px rgba(107, 63, 23, 0.08);
  animation: ${fadeUp} 0.5s ease both;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 30px rgba(107, 63, 23, 0.18);
  }
`;

const Off = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  background: #f08a4b;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
`;

const Visual = styled.div`
  height: 130px;
  border-radius: 20px;
  background: ${(p) => p.$tint};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
  margin-bottom: 12px;
  transition: transform 0.4s ease;

  ${Card}:hover & {
    transform: scale(1.06) rotate(-3deg);
  }
`;

const Mins = styled.span`
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  color: #1f4d3a;
  background: #e4ebd0;
  padding: 3px 9px;
  border-radius: 999px;
  margin-bottom: 6px;
`;

const Name = styled.h4`
  font-size: 15px;
  font-weight: 600;
  color: #6b3f17;
  margin-bottom: 2px;
`;

const Unit = styled.p`
  font-size: 12px;
  color: #8a7a64;
  margin-bottom: 10px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const Price = styled.div`
  font-weight: 700;
  color: #1f4d3a;

  s {
    display: block;
    font-size: 12px;
    font-weight: 400;
    color: #9a8a74;
  }
`;

const Add = styled.button`
  padding: 8px 20px;
  border: 2px solid #1f4d3a;
  border-radius: 14px;
  background: #fffaf0;
  color: #1f4d3a;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    background: #1f4d3a;
    color: #fbf3e0;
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
  }
`;

const Skel = styled.div`
  height: 250px;
  border-radius: 26px;
  background: linear-gradient(
    90deg,
    rgba(107, 63, 23, 0.08) 25%,
    rgba(107, 63, 23, 0.18) 50%,
    rgba(107, 63, 23, 0.08) 75%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.6s infinite linear;
`;

const Msg = styled.div`
  text-align: center;
  padding: 50px 10px;
  color: #6b3f17;
  grid-column: 1 / -1;
`;

const Retry = styled.button`
  margin-top: 14px;
  border: none;
  background: #6b3f17;
  color: #fbf3e0;
  padding: 11px 26px;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
`;

/* ================= COMPONENT ================= */

const Grocery = () => {
  const { cart, addItem, removeItem } = useCart();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [nextOffset, setNextOffset] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const requestId = useRef(0);
  const sentinel = useRef(null);

  // Debounce typing (300 ms) so we don't fetch on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setQuery(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  // Load one page. reset = true starts again from page 0
  const load = useCallback(
    async (offset, reset) => {
      const id = ++requestId.current; // ignore stale responses
      if (reset) setLoading(true);
      else setLoadingMore(true);

      try {
        const res = await fetchGroceries({
          category,
          query,
          offset,
          limit: PAGE_SIZE,
        });
        if (id !== requestId.current) return;

        setItems((prev) => (reset ? res.items : [...prev, ...res.items]));
        setNextOffset(res.nextOffset);
        setTotal(res.total);
        setError("");
      } catch (err) {
        console.error("Grocery fetch failed:", err);
        if (id === requestId.current) setError("Couldn't load groceries.");
      } finally {
        if (id === requestId.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [category, query]
  );

  // First page whenever category / search changes
  useEffect(() => {
    load(0, true);
  }, [load]);

  // Lazy loading: fetch the next page when the bottom sentinel is near view
  useEffect(() => {
    const el = sentinel.current;
    if (!el || nextOffset == null || loading || loadingMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) load(nextOffset, false);
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [nextOffset, loading, loadingMore, load]);

  const toCartItem = (p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    emoji: p.emoji,
    unit: p.unit,
    source: "instamart",
    sourceName: "Grocery",
  });

  return (
    <Page>
      <Hero>
        <HeroTitle>
          Groceries in <span>minutes</span> ⚡
        </HeroTitle>
        <HeroSub>Fresh produce, dairy, snacks and daily needs at your door.</HeroSub>
        <Pills>
          <Pill>🕒 8–15 min delivery</Pill>
          <Pill>🚚 Free above ₹299</Pill>
          <Pill>🌿 Fresh guaranteed</Pill>
        </Pills>
      </Hero>

      <Bar>
        <Search
          type="text"
          placeholder="🔍 Search milk, bread, chips..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Chips>
          {CATEGORIES.map((c) => (
            <Chip
              key={c.id}
              $on={category === c.id}
              onClick={() => setCategory(c.id)}
            >
              {c.emoji} {c.label}
            </Chip>
          ))}
        </Chips>
      </Bar>

      {!loading && !error && (
        <Count>
          {total} {total === 1 ? "product" : "products"}
        </Count>
      )}

      <Grid>
        {loading &&
          Array.from({ length: 8 }).map((_, i) => <Skel key={i} />)}

        {!loading && error && (
          <Msg>
            <h3>😕 {error}</h3>
            <Retry onClick={() => load(0, true)}>Retry</Retry>
          </Msg>
        )}

        {!loading && !error && items.length === 0 && (
          <Msg>
            <h3>No products found 🛍️</h3>
          </Msg>
        )}

        {!loading &&
          items.map((p) => {
            const qty = cart[p.id]?.qty || 0;
            const off = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

            return (
              <Card key={p.id}>
                {off > 0 && <Off>{off}% OFF</Off>}
                <Visual $tint={p.tint}>{p.emoji}</Visual>
                <Mins>⚡ {p.mins} mins</Mins>
                <Name>{p.name}</Name>
                <Unit>{p.unit}</Unit>

                <Row>
                  <Price>
                    ₹{p.price}
                    {off > 0 && <s>₹{p.mrp}</s>}
                  </Price>

                  {qty === 0 ? (
                    <Add onClick={() => addItem(toCartItem(p))}>ADD</Add>
                  ) : (
                    <Stepper>
                      <button onClick={() => removeItem(p.id)}>−</button>
                      <b>{qty}</b>
                      <button onClick={() => addItem(toCartItem(p))}>+</button>
                    </Stepper>
                  )}
                </Row>
              </Card>
            );
          })}

        {loadingMore &&
          Array.from({ length: 4 }).map((_, i) => <Skel key={`more-${i}`} />)}
      </Grid>

      {!loading && nextOffset != null && <div ref={sentinel} style={{ height: 1 }} />}
    </Page>
  );
};

export default Grocery;