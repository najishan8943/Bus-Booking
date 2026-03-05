import React from 'react'
import{FooterContainer,FooterTop,Links,LinkItem,Socials,SocialIcon,FooterBottom} from '../Pages/style'
function Footer() {
  return (
    <FooterContainer>
      <FooterTop>
        <Links>
          <LinkItem href="#">Home</LinkItem>
          <LinkItem href="#">About</LinkItem>
          <LinkItem href="#">Buses</LinkItem>
          <LinkItem href="#">Contact</LinkItem>
        </Links>
        <Socials>
          <SocialIcon href="#">🌐</SocialIcon>
          <SocialIcon href="#">📧</SocialIcon>
          <SocialIcon href="#">🐦</SocialIcon>
        </Socials>
      </FooterTop>
      <FooterBottom>© 2025 BusBooking. All rights reserved.</FooterBottom>
    </FooterContainer>
  );
}

export default Footer;