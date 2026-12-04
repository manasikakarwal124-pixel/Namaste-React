
import styled, { keyframes } from "styled-components";

// Shimmer Animation
const shimmerAnimation = keyframes`
  0% {
    background-position: -1000px 0;
  }

  100% {
    background-position: 1000px 0;
  }
`;

// Common Shimmer Block
const ShimmerBlock = styled.div`
  background: linear-gradient(
    90deg,
    #eeeeee 25%,
    #f5f5f5 50%,
    #eeeeee 75%
  );

  background-size: 1000px 100%;
  animation: ${shimmerAnimation} 1.8s infinite linear;
  border-radius: 8px;
`;

// Shimmer Card
const ShimmerCard = styled.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.08);
`;

// Image Placeholder
const ShimmerImage = styled(ShimmerBlock)`
  width: 100%;
  height: 190px;
  border-radius: 0;
`;

// Card Details
const ShimmerDetails = styled.div`
  padding: 17px;
`;

// Title Placeholder
const ShimmerTitle = styled(ShimmerBlock)`
  width: 70%;
  height: 20px;
  margin-bottom: 14px;
`;

// Text Placeholder
const ShimmerText = styled(ShimmerBlock)`
  width: 100%;
  height: 13px;
  margin-bottom: 15px;
`;

// Footer Placeholder
const ShimmerFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
`;

const ShimmerBadge = styled(ShimmerBlock)`
  width: 65px;
  height: 24px;
`;

const ShimmerArea = styled(ShimmerBlock)`
  width: 100px;
  height: 14px;
`;

// Shimmer Grid
const ShimmerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;

  @media (max-width: 850px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

// Shimmer Component
const Shimmer = ({ count = 8 }) => {
  return (
    <ShimmerGrid aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <ShimmerCard key={index}>
          <ShimmerImage />

          <ShimmerDetails>
            <ShimmerTitle />
            <ShimmerText />

            <ShimmerFooter>
              <ShimmerBadge />
              <ShimmerArea />
            </ShimmerFooter>
          </ShimmerDetails>
        </ShimmerCard>
      ))}
    </ShimmerGrid>
  );
};

export default Shimmer;
