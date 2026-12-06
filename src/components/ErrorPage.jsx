import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import styled from "styled-components";

const Wrap = styled.div`
  max-width: 560px;
  margin: 60px auto;
  padding: 50px 28px;
  text-align: center;
  background: #fffaf0;
  border: 1px solid #e4ebd0;
  border-radius: 32px;
  box-shadow: 0 14px 34px rgba(107, 63, 23, 0.14);

  .emoji {
    font-size: 70px;
  }

  h1 {
    font-family: "Playfair Display", serif;
    color: #1f4d3a;
    font-size: 34px;
    margin: 10px 0;
  }

  p {
    color: #5a4630;
    margin-bottom: 24px;
    line-height: 1.6;
  }

  a,
  button {
    display: inline-block;
    margin: 5px;
    padding: 12px 26px;
    border: none;
    border-radius: 999px;
    background: #6b3f17;
    color: #fbf3e0;
    font-weight: 600;
    font-size: 15px;
    text-decoration: none;
    cursor: pointer;
    transition: 0.3s;
  }

  a:hover,
  button:hover {
    background: #f08a4b;
  }
`;

const ErrorPage = ({ notFound = false }) => {
  const error = useRouteError();

  const is404 =
    notFound || (isRouteErrorResponse(error) && error.status === 404);

  if (error) console.error("Route error:", error);

  return (
    <Wrap>
      <div className="emoji">{is404 ? "🍽️" : "😵"}</div>
      <h1>{is404 ? "Page not found" : "Something went wrong"}</h1>
      <p>
        {is404
          ? "The page you are looking for doesn't exist or was moved."
          : "Don't worry, your cart is safe. Please try again."}
      </p>
      {!is404 && (
        <button onClick={() => window.location.reload()}>Try again</button>
      )}
      <Link to="/">Back to home</Link>
    </Wrap>
  );
};

export default ErrorPage;