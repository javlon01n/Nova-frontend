import React from "react";
import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <div className="site-footer">
      <div className="footer-glow" />
      <div className="footer-glow2" />
      <Container>
        <Stack className="footer-grid">
          <Box className="footer-brand">
            <Box className="footer-logo">NOVA</Box>
            <Box className="foot-desc-txt">
              Modern, quality clothing for men, women and kids. Every
              collection reflects its own signature style.
            </Box>
            <Box className="sns-context">
              <FacebookIcon />
              <TwitterIcon />
              <InstagramIcon />
            </Box>
          </Box>

          <Box className="footer-col">
            <Box className="foot-category-title">Catalog</Box>
            <Box className="foot-category-link">
              <Link to="/products">Men</Link>
              <Link to="/products">Women</Link>
              <Link to="/products">Kids</Link>
            </Box>
          </Box>

          <Box className="footer-col">
            <Box className="foot-category-title">Company</Box>
            <Box className="foot-category-link">
              <Link to="/">Home</Link>
              {authMember && <Link to="/orders">Orders</Link>}
              <Link to="/help">Help</Link>
            </Box>
          </Box>

          <Box className="footer-col">
            <Box className="foot-category-title">Contact</Box>
            <Box className="foot-category-link foot-contact-link">
              <span>+1 (415) 555-0132</span>
              <span>hello@nova.com</span>
              <span>123 Market Street, San Francisco</span>
            </Box>
          </Box>
        </Stack>

        <Stack className="footer-bottom">
          <span>© NOVA. All rights reserved.</span>
          <span>Privacy Policy · Terms of Service</span>
        </Stack>
      </Container>
    </div>
  );
}
