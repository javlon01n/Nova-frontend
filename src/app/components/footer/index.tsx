import React from "react";
import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { ProductCollection } from "../../../lib/enums/product.enum";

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
              <Link to={`/products?collection=${ProductCollection.MAN}`}>Men</Link>
              <Link to={`/products?collection=${ProductCollection.WOMAN}`}>Women</Link>
              <Link to={`/products?collection=${ProductCollection.KIDS}`}>Kids</Link>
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
              <span>+82 10 3977 6066</span>
              <span>hello@nova.com</span>
              <span>230번길 60 Convensia-daero, Yeonsu-gu, Incheon, South Korea</span>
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
