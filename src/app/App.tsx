import React, { useEffect, useRef, useState } from "react";
import Button from "@mui/material/Button";
// import { RippleBadge } from "./MaterialTheme/styled";
import { Switch, Link, Route, useLocation, useHistory } from "react-router-dom";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./screens/userPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
// @ts-ignore: Allow side-effect CSS import without type declarations
import "../css/app.css";
// @ts-ignore: Allow side-effect CSS import without type declarations
import '../css/navbar.css'
// @ts-ignore: Allow side-effect CSS import without type declarations
import '../css/footer.css'
import HelpPage from "./screens/helpPage";
import FavoritesPage from "./screens/favoritesPage";
import LoginPage from "./screens/loginPage";
import SignupPage from "./screens/signupPage";
import Test from "./screens/Test";
import useBasket from "./hooks/useBasket";
import { T } from "../lib/types/common";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../lib/sweetAlert";
import { Messages } from "../lib/config";
import MemberService from "./services/MemberService";
import { useGlobals } from "./hooks/useGlobals";


function App() {
  const location = useLocation();
  const history = useHistory();
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket()
  const { setAuthMember } = useGlobals();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const locationKey = location.key ?? `${location.pathname}${location.search}`;

  useEffect(() => {
    // the browser's own back/forward scroll restoration races our own
    // scrollTo below and can win, landing on a stale pixel offset instead
    // of the top of the new page — disable it so ours is the only one.
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // continuously remember how far the user has scrolled on the page they're
  // currently on, so a later "Back" can return them to that exact spot
  useEffect(() => {
    const onScroll = () => {
      scrollPositionsRef.current.set(locationKey, window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locationKey]);

  useEffect(() => {
    if (history.action === "POP") {
      // Back/Forward button — return to where the user left off on this page
      window.scrollTo(0, scrollPositionsRef.current.get(locationKey) ?? 0);
    } else {
      // navigating to a new page — always start at the top
      window.scrollTo(0, 0);
    }
  }, [locationKey, history.action]);

  /**HANDLERS */

  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  }

  const handleCloseLogout = () => {
    setAnchorEl(null);
  }

  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService()
      await member.logout();
      await sweetTopSuccessAlert("Success", 1000)
      setAuthMember(null)
    } catch (err) {
      console.log(err)
      sweetErrorHandling(Messages.error1)
    }
  }




  return (
    <>
      {isAuthPage ? null : location.pathname === "/" ?
        <HomeNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
        :
        <OtherNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />}
      <Switch>
        <Route path="/products">
          <ProductsPage onAdd={onAdd} />
        </Route>
        <Route path="/favorites">
          <FavoritesPage onAdd={onAdd} />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>
        <Route path="/login">
          <LoginPage />
        </Route>
        <Route path="/signup">
          <SignupPage />
        </Route>
        <Route path="/">
          <HomePage onAdd={onAdd} />
        </Route>
      </Switch>
      {isAuthPage ? null : <Footer />}
    </>)
}



export default App;





