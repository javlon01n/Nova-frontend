import { Container, ListItemIcon, Menu, MenuItem } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { height, Stack } from "@mui/system";
import { NavLink, useHistory } from "react-router-dom";
import Basket from "./Basket";
import HeroCarousel from "../HeroCarousel";
import React, { useEffect, useState } from 'react'
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { Logout } from "@mui/icons-material";


interface HomeNavbarProps {
    cartItems: CartItem[];
    onAdd: (item: CartItem) => void
    onRemove: (item: CartItem) => void
    onDelete: (item: CartItem) => void
    onDeleteAll: () => void
    handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void
    anchorEl: HTMLElement | null;
    handleCloseLogout: () => void;
    handleLogoutRequest: () => void
}

export default function HomeNavbar(props: HomeNavbarProps) {
    const { cartItems, onAdd, onRemove, onDelete, onDeleteAll, handleLogoutClick, anchorEl, handleCloseLogout, handleLogoutRequest } = props

    const { authMember } = useGlobals()
    const history = useHistory()
    const [navSearchText, setNavSearchText] = useState<string>("")

    const handleNavSearch = () => {
        if (navSearchText.trim() === "") return;
        history.push(`/products?search=${encodeURIComponent(navSearchText.trim())}`)
    }

    return (
        <div className="home-navbar">
            <Container className="navbar-container">
                <Stack className="menu">
                    <Box className={"brand-cluster"}>
                        <NavLink to="/">
                            <img className="brand-logo" src="/icons/ChatGPT.png" style={{ width: "125px", height: "30px" }}></img>
                        </NavLink>
                    </Box>

                    <Stack className="links">
                        <Box className={"hover-line"}>
                            <NavLink activeClassName={"underline"} exact to="/">Home</NavLink>
                        </Box>
                        <Box className={"hover-line"}>
                            <NavLink activeClassName={"underline"} to="/products">Products</NavLink>
                        </Box>
                        {authMember ? (
                            <Box className={"hover-line"}>
                                <NavLink activeClassName={"underline"} to="/orders">Orders</NavLink>
                            </Box>
                        )
                            : null}
                        {authMember ? (
                            <Box className={"hover-line"}>
                                <NavLink activeClassName={"underline"} to="/member-page">My Page</NavLink>
                            </Box>
                        )
                            : null}
                        <Box className={"hover-line"}>
                            <NavLink activeClassName={"underline"} to="/help">Help</NavLink>
                        </Box>

                        <Box className="nav-search">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ cursor: "pointer" }} onClick={handleNavSearch}><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                            <input
                                placeholder="Search products (e.g. jacket, dress)"
                                value={navSearchText}
                                onChange={(e) => setNavSearchText(e.target.value)}
                                onKeyDown={(e) => { if (e.key === "Enter") handleNavSearch(); }}
                            />
                        </Box>
                    </Stack>

                    <Box className={"account-cluster"}>
                        {/* BASKET */}
                        <Basket cartItems={cartItems}
                            onAdd={onAdd}
                            onRemove={onRemove}
                            onDelete={onDelete}
                            onDeleteAll={onDeleteAll} />

                        {!authMember ? (
                            <Stack direction={"row"} alignItems={"center"} gap={"12px"}>
                                <Box className={"hover-line"} sx={{ cursor: "pointer" }} onClick={() => history.push("/signup")}>
                                    Sign Up
                                </Box>
                                <Button className="login-button" variant="contained" style={{ background: "#3776CC", color: "#f8f8ff" }} onClick={() => history.push("/login")}>
                                    Login
                                </Button>
                            </Stack>
                        ) : (<img style={{ width: "50px", height: "50px", borderRadius: "24px" }}
                            src={authMember.memberImage ? `${serverApi}/${authMember.memberImage}` : "/icons/default-user.svg"}
                            aria-haspopup={"true"}
                            onClick={handleLogoutClick}
                        />)}

                        <Menu
                            anchorEl={anchorEl}
                            id="account-menu"
                            open={Boolean(anchorEl)}
                            onClose={handleCloseLogout}
                            onClick={handleCloseLogout}
                            PaperProps={{
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                    mt: 1.5,
                                    '& .MuiAvatar-root': {
                                        width: 32,
                                        height: 32,
                                        ml: -0.5,
                                        mr: 1,
                                    },
                                    '&:before': {
                                        content: '""',
                                        display: 'block',
                                        position: 'absolute',
                                        top: 0,
                                        right: 14,
                                        width: 10,
                                        height: 10,
                                        bgcolor: 'background.paper',
                                        transform: 'translateY(-50%) rotate(45deg)',
                                        zIndex: 0,
                                    },
                                },
                            }}
                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        >
                            <MenuItem onClick={handleLogoutRequest}>
                                <ListItemIcon>
                                    <Logout fontSize="small" style={{ color: 'blue' }} />
                                </ListItemIcon>
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>
                </Stack>


                <div className={"hero-carousel-frame"}>
                    <HeroCarousel />
                </div>

            </Container>
        </div >
    )
}