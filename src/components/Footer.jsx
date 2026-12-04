
import styled from "styled-components";

const FooterContainer = styled.footer`
  width: 100%;
  background: #222;
  color: white;
  padding: 25px 15px;
  text-align: center;
  margin-top: 40px;
`;

const FooterText = styled.p`
  font-size: 14px;
  margin: 0;
  color: #ddd;

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterText>
        &copy; 2026 Food App. All rights reserved.
      </FooterText>
    </FooterContainer>
  );
};

export default Footer;
