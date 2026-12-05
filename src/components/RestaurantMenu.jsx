import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styled, { keyframes } from "styled-components";

/* ================= CONFIG ================= */

// Keep the SAME coordinates as the restaurant list in Body.jsx
const LAT = 18.5204;
const LNG = 73.8567;
const IMG =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fill/";

/* ================= API ================= */

// Tries the mobile endpoint first, then the old web one.
const fetchMenu = async (resId, signal) => {
  const qs =
    `page-type=REGULAR_MENU&complete-menu=true&lat=${LAT}&lng=${LNG}` +
    `&restaurantId=${resId}&submitAction=ENTER`;

  const urls = [`/swiggy/mapi/menu/pl?${qs}`, `/swiggy/dapi/menu/pl?${qs}`];

  for (const url of urls) {
    try {
      const res = await fetch(url, { signal });
      if (!res.ok) continue;

      const text = await res.text();
      if (!text) continue; // empty 202 response

      const data = JSON.parse(text)?.data;
      if (data?.cards?.length) return data;
    } catch (err) {
      if (err.name === "AbortError") throw err;
    }
  }

  throw new Error("Menu not available");
};

/* ================= HELPERS ================= */

const isVeg = (it) =>
  it?.isVeg === 1 || it?.itemAttribute?.vegClassifier === "VEG";

const priceOf = (it) =>
  (it?.finalPrice || it?.price || it?.defaultPrice || 0) / 100;

const basePriceOf = (it) => (it?.price || it?.defaultPrice || 0) / 100;

const rupee = (n) => `₹${Number.isInteger(n) ? n : n.toFixed(2)}`;

/* ================= STYLES ================= */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -800px 0; }
  100% { background-position: 800px 0; }
`;

const Page = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 26px 20px 140px;
`;

const BackBtn = styled.button`
  border: none;
  background: #e4ebd0;
  color: #1f4d3a;
  font-weight: 600;
  font-size: 14px;
  padding: 9px 18px;
  border-radius: 999px;
  cursor: pointer;
  margin-bottom: 18px;
  transition: 0.3s;

  &:hover {
    background: #1f4d3a;
    color: #fbf3e0;
  }
`;

const Hero = styled.section`
  position: relative;
  overflow: hidden;
  background: #1f4d3a;
  color: #fbf3e0;
  border-radius: 32px;
  padding: 34px 30px;
  margin-bottom: 26px;
  box-shadow: 0 16px 36px rgba(31, 77, 58, 0.35);
  animation: ${fadeUp} 0.6s ease both;

  &::before {
    content: "";
    position: absolute;
    top: -70px;
    right: -50px;
    width: 230px;
    height: 230px;
    border-radius: 50%;
    background: #f08a4b;
    opacity: 0.9;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -90px;
    right: 120px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: #a9bd8b;
    opacity: 0.35;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

const Title = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 8px;
  max-width: 85%;

  @media (max-width: 600px) {
    font-size: 28px;
  }
`;

const Cuisine = styled.p`
  font-size: 15px;
  color: #dcd3a6;
  margin-bottom: 18px;
`;

const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Pill = styled.span`
  padding: 7px 15px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  background: ${(p) => (p.$accent ? "#f08a4b" : "rgba(251, 243, 224, 0.15)")};
  color: #fff;
`;

const Toolbar = styled.div`
  position: sticky;
  top: 88px;
  z-index: 900;
  background: rgba(251, 243, 224, 0.92);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 14px;
  margin-bottom: 24px;
  box-shadow: 0 8px 22px rgba(107, 63, 23, 0.12);
`;

const ToolRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
`;

const SearchBox = styled.input`
  flex: 1;
  min-width: 160px;
  padding: 11px 18px;
  border-radius: 999px;
  border: 2px solid #a9bd8b;
  background: #fffaf0;
  color: #3a2a14;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #f08a4b;
  }
`;

const Chip = styled.button`
  padding: 9px 16px;
  border-radius: 999px;
  border: 2px solid ${(p) => (p.$on ? "#1f4d3a" : "#a9bd8b")};
  background: ${(p) => (p.$on ? "#1f4d3a" : "#fffaf0")};
  color: ${(p) => (p.$on ? "#fbf3e0" : "#1f4d3a")};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: 0.25s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const SortSelect = styled.select`
  padding: 10px 14px;
  border-radius: 999px;
  border: 2px solid #a9bd8b;
  background: #fffaf0;
  color: #1f4d3a;
  font-size: 13px;
  font-weight: 600;
  outline: none;
`;

const ChipScroll = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 12px;
  overflow-x: auto;
  padding-bottom: 4px;

  &::-webkit-scrollbar {
    height: 0;
  }
`;

const Section = styled.section`
  margin-bottom: 22px;
  scroll-margin-top: 190px;
`;

const SectionHead = styled.button`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: none;
  background: #e4ebd0;
  color: #1f4d3a;
  padding: 15px 22px;
  border-radius: 22px;
  cursor: pointer;
  font-family: "Playfair Display", serif;
  font-size: 20px;
  font-weight: 700;
  text-align: left;
  margin-bottom: 14px;

  span {
    font-family: "Poppins", sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: #6b3f17;
  }
`;

const ItemCard = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 18px;
  background: #fffaf0;
  border: 1px solid #e4ebd0;
  border-radius: 24px;
  padding: 18px;
  margin-bottom: 14px;
  box-shadow: 0 6px 18px rgba(107, 63, 23, 0.08);
  animation: ${fadeUp} 0.5s ease both;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 28px rgba(107, 63, 23, 0.16);
  }
`;

const ItemInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const VegMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border: 2px solid ${(p) => (p.$veg ? "#2e9e5b" : "#b42318")};
  border-radius: 4px;
  margin-right: 8px;
  vertical-align: middle;

  &::after {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${(p) => (p.$veg ? "#2e9e5b" : "#b42318")};
  }
`;

const Best = styled.span`
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  background: #f08a4b;
  padding: 3px 10px;
  border-radius: 999px;
  margin-left: 6px;
  vertical-align: middle;
`;

const ItemName = styled.h4`
  font-size: 17px;
  font-weight: 600;
  color: #6b3f17;
  margin: 6px 0 4px;
`;

const Price = styled.p`
  font-weight: 700;
  color: #1f4d3a;
  margin-bottom: 6px;

  s {
    color: #9a8a74;
    font-weight: 400;
    font-size: 13px;
    margin-left: 6px;
  }
`;

const Desc = styled.p`
  font-size: 13px;
  line-height: 1.55;
  color: #5a4630;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Rate = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: #1f4d3a;
  margin-bottom: 4px;
`;

const ImgWrap = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 130px;
  height: 120px;
  margin-bottom: 14px;

  @media (max-width: 500px) {
    width: 105px;
    height: 100px;
  }
`;

const Dish = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
`;

const NoImg = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 20px;
  background: #e4ebd0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 38px;
`;

const AddWrap = styled.div`
  position: absolute;
  left: 50%;
  bottom: -16px;
  transform: translateX(-50%);
`;

const AddBtn = styled.button`
  min-width: 88px;
  padding: 8px 18px;
  border: 2px solid #1f4d3a;
  border-radius: 14px;
  background: #fffaf0;
  color: #1f4d3a;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
  transition: 0.25s;

  &:hover {
    background: #1f4d3a;
    color: #fbf3e0;
  }
`;

const Stepper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 96px;
  background: #1f4d3a;
  color: #fbf3e0;
  border-radius: 14px;
  padding: 5px 8px;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.2);

  button {
    border: none;
    background: transparent;
    color: #fbf3e0;
    font-size: 20px;
    font-weight: 700;
    width: 26px;
    cursor: pointer;
  }

  b {
    font-size: 14px;
  }
`;

const CartBar = styled(Link)`
  position: fixed;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  z-index: 950;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  width: min(560px, 92vw);
  padding: 16px 26px;
  border-radius: 999px;
  background: linear-gradient(135deg, #1f4d3a, #2e6b50);
  color: #fbf3e0;
  text-decoration: none;
  font-weight: 600;
  box-shadow: 0 16px 36px rgba(31, 77, 58, 0.5);
  animation: ${fadeUp} 0.4s ease both;

  span:last-child {
    background: #f08a4b;
    padding: 7px 16px;
    border-radius: 999px;
    color: #fff;
  }
`;

const ClearBtn = styled.button`
  border: none;
  background: transparent;
  color: #b42318;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  text-decoration: underline;
`;

const Msg = styled.div`
  text-align: center;
  padding: 50px 10px;
  color: #6b3f17;

  h3 {
    margin-bottom: 14px;
  }

  button {
    border: none;
    background: #6b3f17;
    color: #fbf3e0;
    padding: 12px 28px;
    border-radius: 999px;
    font-weight: 600;
    cursor: pointer;
  }
`;

const Skel = styled.div`
  height: ${(p) => p.$h || 20}px;
  width: ${(p) => p.$w || "100%"};
  margin-bottom: 14px;
  border-radius: ${(p) => p.$r || 12}px;
  background: linear-gradient(
    90deg,
    rgba(107, 63, 23, 0.08) 25%,
    rgba(107, 63, 23, 0.18) 50%,
    rgba(107, 63, 23, 0.08) 75%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.6s infinite linear;
`;

/* ================= COMPONENT ================= */

const RestaurantMenu = () => {
  const { resId } = useParams();
  const navigate = useNavigate();

  const [resInfo, setResInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [bestOnly, setBestOnly] = useState(false);
  const [sort, setSort] = useState("default");
  const [closed, setClosed] = useState({});

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("foodvilla_cart")) || {};
    } catch {
      return {};
    }
  });

  // Fetch menu
  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setResInfo(null);

    fetchMenu(resId, controller.signal)
      .then(setResInfo)
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Menu fetch failed:", err);
          setError("We couldn't load this menu right now.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [resId, reloadKey]);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem("foodvilla_cart", JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  // Restaurant details
  const info = useMemo(
    () =>
      resInfo?.cards?.find((c) => c?.card?.card?.info?.name)?.card?.card
        ?.info || {},
    [resInfo]
  );

  const {
    name,
    cuisines,
    costForTwoMessage,
    avgRating,
    totalRatingsString,
    areaName,
    sla,
  } = info;

  // Menu sections (handles normal + nested categories)
  const sections = useMemo(() => {
    const cards =
      resInfo?.cards?.find((c) => c?.groupedCard)?.groupedCard?.cardGroupMap
        ?.REGULAR?.cards || [];

    const out = [];

    cards.forEach((c) => {
      const card = c?.card?.card;

      if (card?.itemCards?.length) {
        out.push({
          title: card.title,
          items: card.itemCards.map((i) => i?.card?.info).filter(Boolean),
        });
      } else if (card?.categories?.length) {
        card.categories.forEach((sub) => {
          if (sub?.itemCards?.length) {
            out.push({
              title: sub.title,
              items: sub.itemCards.map((i) => i?.card?.info).filter(Boolean),
            });
          }
        });
      }
    });

    return out.map((s, idx) => ({ ...s, idx }));
  }, [resInfo]);

  // Apply search / filters / sort
  const visibleSections = useMemo(() => {
    const q = search.trim().toLowerCase();

    return sections
      .map((sec) => {
        let items = sec.items.filter((it) => {
          if (vegOnly && !isVeg(it)) return false;
          if (bestOnly && !it.isBestseller) return false;
          if (
            q &&
            !(
              it.name?.toLowerCase().includes(q) ||
              it.description?.toLowerCase().includes(q)
            )
          )
            return false;
          return true;
        });

        if (sort === "low")
          items = [...items].sort((a, b) => priceOf(a) - priceOf(b));
        if (sort === "high")
          items = [...items].sort((a, b) => priceOf(b) - priceOf(a));

        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [sections, search, vegOnly, bestOnly, sort]);

  /* ---------- cart actions ---------- */

  const addItem = (it) => {
    const entries = Object.values(cart);

    if (entries.length && entries[0].resId !== resId) {
      const ok = window.confirm(
        "Your cart has items from another restaurant. Clear it and add this item?"
      );
      if (!ok) return;

      setCart({
        [it.id]: { id: it.id, name: it.name, price: priceOf(it), qty: 1, resId },
      });
      return;
    }

    setCart((prev) => ({
      ...prev,
      [it.id]: {
        id: it.id,
        name: it.name,
        price: priceOf(it),
        qty: (prev[it.id]?.qty || 0) + 1,
        resId,
      },
    }));
  };

  const removeItem = (it) => {
    setCart((prev) => {
      const current = prev[it.id];
      if (!current) return prev;

      if (current.qty <= 1) {
        const { [it.id]: _removed, ...rest } = prev;
        return rest;
      }

      return { ...prev, [it.id]: { ...current, qty: current.qty - 1 } };
    });
  };

  const cartList = Object.values(cart);
  const cartCount = cartList.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cartList.reduce((sum, i) => sum + i.qty * i.price, 0);

  const scrollToSection = (idx) => {
    setClosed((prev) => ({ ...prev, [idx]: false }));
    document
      .getElementById(`cat-${idx}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ---------- render states ---------- */

  if (loading) {
    return (
      <Page>
        <Skel $h={230} $r={32} />
        <Skel $h={70} $r={24} />
        <Skel $h={120} $r={24} />
        <Skel $h={120} $r={24} />
        <Skel $h={120} $r={24} />
      </Page>
    );
  }

  if (error) {
    return (
      <Page>
        <BackBtn onClick={() => navigate(-1)}>← Back</BackBtn>
        <Msg>
          <h3>😕 {error}</h3>
          <p style={{ marginBottom: 18 }}>
            Check that your dev server was restarted after adding the Vite
            proxy, then try again.
          </p>
          <button onClick={() => setReloadKey((k) => k + 1)}>Retry</button>
        </Msg>
      </Page>
    );
  }

  return (
    <Page>
      <BackBtn onClick={() => navigate(-1)}>← Back</BackBtn>

      <Hero>
        <Title>{name}</Title>
        <Cuisine>{cuisines?.join(", ")}</Cuisine>

        <PillRow>
          {avgRating ? (
            <Pill $accent>
              ⭐ {avgRating}
              {totalRatingsString ? ` (${totalRatingsString})` : ""}
            </Pill>
          ) : null}
          {sla?.slaString ? <Pill>🕒 {sla.slaString}</Pill> : null}
          {costForTwoMessage ? <Pill>💰 {costForTwoMessage}</Pill> : null}
          {areaName ? <Pill>📍 {areaName}</Pill> : null}
        </PillRow>
      </Hero>

      <Toolbar>
        <ToolRow>
          <SearchBox
            type="text"
            placeholder="🔍 Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Chip $on={vegOnly} onClick={() => setVegOnly((v) => !v)}>
            🟢 Veg only
          </Chip>
          <Chip $on={bestOnly} onClick={() => setBestOnly((v) => !v)}>
            🔥 Bestsellers
          </Chip>
          <SortSelect value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Recommended</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </SortSelect>
        </ToolRow>

        <ChipScroll>
          {visibleSections.map((sec) => (
            <Chip key={sec.idx} onClick={() => scrollToSection(sec.idx)}>
              {sec.title} ({sec.items.length})
            </Chip>
          ))}
        </ChipScroll>
      </Toolbar>

      {visibleSections.length === 0 && (
        <Msg>
          <h3>No dishes match your filters 🍽️</h3>
        </Msg>
      )}

      {visibleSections.map((sec) => (
        <Section key={sec.idx} id={`cat-${sec.idx}`}>
          <SectionHead
            onClick={() =>
              setClosed((prev) => ({ ...prev, [sec.idx]: !prev[sec.idx] }))
            }
          >
            {sec.title}
            <span>
              {sec.items.length} items {closed[sec.idx] ? "▾" : "▴"}
            </span>
          </SectionHead>

          {!closed[sec.idx] &&
            sec.items.map((it, i) => {
              const qty = cart[it.id]?.qty || 0;
              const base = basePriceOf(it);
              const final = priceOf(it);

              return (
                <ItemCard key={`${sec.idx}-${it.id}-${i}`}>
                  <ItemInfo>
                    <div>
                      <VegMark $veg={isVeg(it)} />
                      {it.isBestseller ? <Best>🔥 Bestseller</Best> : null}
                    </div>

                    <ItemName>{it.name}</ItemName>

                    <Price>
                      {rupee(final)}
                      {base > final ? <s>{rupee(base)}</s> : null}
                    </Price>

                    {it.ratings?.aggregatedRating?.rating ? (
                      <Rate>⭐ {it.ratings.aggregatedRating.rating}</Rate>
                    ) : null}

                    {it.description ? <Desc>{it.description}</Desc> : null}
                  </ItemInfo>

                  <ImgWrap>
                    {it.imageId ? (
                      <Dish src={IMG + it.imageId} alt={it.name} loading="lazy" />
                    ) : (
                      <NoImg>🍛</NoImg>
                    )}

                    <AddWrap>
                      {qty === 0 ? (
                        <AddBtn onClick={() => addItem(it)}>ADD</AddBtn>
                      ) : (
                        <Stepper>
                          <button onClick={() => removeItem(it)}>−</button>
                          <b>{qty}</b>
                          <button onClick={() => addItem(it)}>+</button>
                        </Stepper>
                      )}
                    </AddWrap>
                  </ImgWrap>
                </ItemCard>
              );
            })}
        </Section>
      ))}

      {cartCount > 0 && (
        <>
          <div style={{ textAlign: "center", marginTop: 10 }}>
            <ClearBtn onClick={() => setCart({})}>Clear cart</ClearBtn>
          </div>

          <CartBar to="/Cart">
            <span>
              🛒 {cartCount} {cartCount === 1 ? "item" : "items"} •{" "}
              {rupee(cartTotal)}
            </span>
            <span>View Cart →</span>
          </CartBar>
        </>
      )}
    </Page>
  );
};

export default RestaurantMenu;