
import { useState, useEffect } from "react";
import styled from "styled-components";

const ThemeButton = styled.button`
  padding: 9px 16px;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  background: var(--button-bg);
  color: var(--button-text);
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const theme = isDark ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [isDark]);

  return (
    <ThemeButton onClick={() => setIsDark((prev) => !prev)}>
      {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </ThemeButton>
  );
};

export default ThemeToggle;
