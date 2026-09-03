import { Container, ListItemIcon, Menu, MenuItem } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { height, Stack } from "@mui/system";
import { NavLink, useHistory } from "react-router-dom";
import Basket from "./Basket";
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


                <Stack className={"hero-banner"}>
                    <div className={"hero-left"}>
                        <div className={"head-main-txt"}>
                            Wear Confidence, <span className="grad-text">Own Your Style</span>
                        </div>
                        <div className={"wel-txt"}>
                            Trendy collections for men, women &amp; kids. New styles land every week.
                        </div>
                        <div className={"hero-actions"}>
                            <button className={"pill-cta"} onClick={() => history.push("/products")}>
                                Shop Now
                            </button>
                            <button className={"btn-outline"} onClick={() => window.location.assign("/products")}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                                View Lookbook
                            </button>
                        </div>
                        <div className={"feature-row"}>
                            <div className={"feature-item"}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth={1.7}><rect x="1" y="7" width="14" height="10" /><path d="M15 10h4l3 3v4h-7z" /><circle cx="6" cy="19" r="1.6" /><circle cx="17.5" cy="19" r="1.6" /></svg>
                                <div><b>Free Shipping</b><span>On orders over $100</span></div>
                            </div>
                            <div className={"feature-item"}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--pink-500)" strokeWidth={1.7}><path d="M4 4v6h6M20 20v-6h-6" /><path d="M5 15a8 8 0 0 0 14.5 3M19 9A8 8 0 0 0 4.5 6" /></svg>
                                <div><b>Easy Returns</b><span>Within 5 days</span></div>
                            </div>
                            <div className={"feature-item"}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--orange-500)" strokeWidth={1.7}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /></svg>
                                <div><b>Secure Payment</b><span>100% protected</span></div>
                            </div>
                        </div>
                    </div>

                    <div className={"hero-right"}>
                        <div className={"badge-glow blue"} />
                        <div className={"badge-glow pink"} />
                        <img className={"hero-badge-img"} src={"/icons/IMAGE.png"} alt="NOVA — Men, Women, Kids" />
                        <div className={"lamp-glow blue"}>
                            <span className={"lamp-halo"} />
                            <span className={"lamp-rays"} />
                            <span className={"lamp-core"} />
                        </div>
                        <div className={"lamp-glow pink"}>
                            <span className={"lamp-halo"} />
                            <span className={"lamp-rays"} />
                            <span className={"lamp-core"} />
                        </div>
                    </div>
                </Stack>

            </Container>
        </div >
    )
}