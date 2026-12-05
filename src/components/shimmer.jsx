import styled, { keyframes } from "styled-components";

const shimmerAnimation = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const ShimmerBlock = styled.div`
  background: linear-gradient(
    90deg,
    rgba(107, 63, 23, 0.08) 25%,
    rgba(107, 63, 23, 0.18) 50%,
    rgba(107, 63, 23, 0.08) 75%
  );
  background-size: 1000px 100%;
  animation: ${shimmerAnimation} 1.8s infinite linear;
  border-radius: 10px;
`;

const ShimmerCard = styled.div`
  background: #e4ebd0;
  border-radius: 28px;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(107, 63, 23, 0.1);
`;

const ShimmerImage = styled(ShimmerBlock)`
  width: 100%;
  height: 190px;
  border-radius: 20px;
`;

const ShimmerDetails = styled.div`
  padding: 16px 6px 6px;
`;

const ShimmerTitle = styled(ShimmerBlock)`
  width: 70%;
  height: 20px;
  margin-bottom: 14px;
`;

const ShimmerText = styled(ShimmerBlock)`
  width: 100%;
  height: 13px;
  margin-bottom: 15px;
`;

const ShimmerFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
`;

const ShimmerBadge = styled(ShimmerBlock)`
  width: 65px;
  height: 26px;
  border-radius: 999px;
`;

const ShimmerArea = styled(ShimmerBlock)`
  width: 100px;
  height: 14px;
`;

const ShimmerGrid = styled.div`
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