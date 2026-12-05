import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const bob = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
`;

export const BodyContainer = styled.div`
  width: 100%;
  max-width: 1250px;
  margin: 0 auto;
  padding: 30px 25px;
`;

/* ---------- HERO ---------- */
export const Hero = styled.section`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: center;
  gap: 30px;
  min-height: 440px;
  margin-bottom: 50px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

export const HeroText = styled.div`
  animation: ${fadeUp} 0.8s ease both;
`;

export const HeroEyebrow = styled.span`
  display: inline-block;
  padding: 7px 16px;
  margin-bottom: 18px;
  border-radius: 999px;
  background: #e4ebd0;
  color: #1f4d3a;
  font-size: 13px;
  font-weight: 600;
`;

export const HeroTitle = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: 58px;
  line-height: 1.1;
  font-weight: 800;
  color: #6b3f17;
  margin-bottom: 18px;

  span {
    font-family: "Playfair Display", serif;
    color: #f08a4b;
    font-style: italic;
  }

  @media (max-width: 600px) {
    font-size: 38px;
  }
`;

export const HeroSub = styled.p`
  font-size: 16px;
  line-height: 1.7;
  color: #5a4630;
  max-width: 480px;
  margin-bottom: 28px;

  @media (max-width: 850px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

export const HeroCTA = styled.button`
  padding: 15px 38px;
  border: none;
  border-radius: 999px;
  background: #6b3f17;
  color: #fbf3e0;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 22px rgba(107, 63, 23, 0.35);
  transition: 0.3s;

  &:hover {
    background: #f08a4b;
    transform: translateY(-4px);
  }
`;

export const HeroImages = styled.div`
  position: relative;
  height: 400px;

  &::before {
    content: "";
    position: absolute;
    inset: 0 0 0 10%;
    background: #a9bd8b;
    border-radius: 60% 40% 55% 45% / 55% 50% 50% 45%;
    z-index: 0;
  }

  @media (max-width: 850px) {
    height: 340px;
  }
`;

const circlePos = [
  "top: 6%; right: 6%; width: 300px; height: 300px;",
  "bottom: 4%; left: 6%; width: 160px; height: 160px;",
  "bottom: 0%; right: 14%; width: 130px; height: 130px;",
];

export const HeroCircle = styled.img`
  position: absolute;
  z-index: 1;
  object-fit: cover;
  border-radius: 50%;
  border: 8px solid #fbf3e0;
  box-shadow: 0 18px 35px rgba(107, 63, 23, 0.3);
  animation: ${bob} ${(p) => 5 + p.$i}s ease-in-out infinite;
  ${(p) => circlePos[p.$i] || circlePos[0]}

  @media (max-width: 600px) {
    transform: scale(0.75);
  }
`;

/* ---------- SECTION ---------- */
export const PageHeading = styled.h2`
  font-family: "Playfair Display", serif;
  font-size: 44px;
  font-weight: 800;
  color: #1f4d3a;
  margin-bottom: 24px;

  &::after {
    content: "";
    display: block;
    width: 80px;
    height: 6px;
    margin-top: 10px;
    border-radius: 999px;
    background: #f08a4b;
  }

  @media (max-width: 600px) {
    font-size: 32px;
  }
`;

export const FilterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 30px;
  padding: 16px;
  background: #e4ebd0;
  border-radius: 28px;
  box-shadow: 0 8px 24px rgba(107, 63, 23, 0.1);

  @media (max-width: 650px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const SearchContainer = styled.div`
  display: flex;
  gap: 10px;
  flex: 1;
  max-width: 520px;

  @media (max-width: 650px) {
    max-width: 100%;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 13px 20px;
  color: #3a2a14;
  background: #fffaf0;
  border: 2px solid #a9bd8b;
  border-radius: 999px;
  outline: none;
  font-size: 15px;
  transition: 0.3s;

  &::placeholder {
    color: #8a7a64;
  }

  &:focus {
    border-color: #f08a4b;
    box-shadow: 0 0 0 4px rgba(240, 138, 75, 0.2);
  }
`;

export const PrimaryButton = styled.button`
  padding: 12px 26px;
  background: #6b3f17;
  color: #fbf3e0;
  border: none;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #f08a4b;
    transform: translateY(-3px);
    box-shadow: 0 8px 18px rgba(240, 138, 75, 0.45);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

export const SecondaryButton = styled.button`
  padding: 12px 22px;
  background: #fffaf0;
  color: #1f4d3a;
  border: 2px solid #1f4d3a;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #1f4d3a;
    color: #fbf3e0;
    transform: translateY(-3px);
  }
`;

export const RestaurantCount = styled.h3`
  font-size: 18px;
  color: #1f4d3a;
  margin-bottom: 22px;
  font-weight: 600;
`;

export const RestaurantGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;

  @media (max-width: 850px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

export const RestaurantImage = styled.img`
  width: 100%;
  height: 190px;
  object-fit: cover;
  display: block;
  border-radius: 20px;
  transition: transform 0.5s ease;
`;

export const RestaurantCard = styled.div`
  position: relative;
  background: #e4ebd0;
  border-radius: 28px;
  padding: 12px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(107, 63, 23, 0.12);
  animation: ${fadeUp} 0.6s ease both;
  transition: transform 0.35s ease, box-shadow 0.35s ease;

  &::after {
    content: "";
    position: absolute;
    top: -18px;
    right: -18px;
    width: 70px;
    height: 70px;
    border-radius: 50%;
    background: #f08a4b;
    opacity: 0.9;
    transition: transform 0.4s ease;
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 22px 40px rgba(107, 63, 23, 0.25);
  }

  &:hover::after {
    transform: scale(1.5);
  }

  &:hover ${RestaurantImage} {
    transform: scale(1.06);
  }
`;

export const CardDetails = styled.div`
  padding: 16px 6px 6px;
`;

export const RestaurantName = styled.h3`
  font-family: "Playfair Display", serif;
  font-size: 21px;
  font-weight: 700;
  color: #6b3f17;
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Cuisines = styled.p`
  font-size: 13px;
  color: #5a4630;
  margin-bottom: 15px;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const RestaurantInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

export const Rating = styled.span`
  background: #f08a4b;
  color: #fff;
  padding: 6px 13px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
`;

export const AreaName = styled.span`
  background: #fffaf0;
  color: #6b3f17;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  text-align: right;
`;

export const LoadMoreContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 40px 0;
`;

export const LoadMoreButton = styled(PrimaryButton)`
  padding: 15px 38px;
  font-size: 15px;
  background: #1f4d3a;

  &:hover {
    background: #f08a4b;
  }
`;

export const Message = styled.h3`
  text-align: center;
  color: #6b3f17;
  padding: 35px 10px;
  grid-column: 1 / -1;
`;

export const ErrorMessage = styled.h2`
  color: #b42318;
  text-align: center;
  padding: 30px 10px;
`;