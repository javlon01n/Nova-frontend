import React from "react";
import { Container } from "@mui/material";

export default function Advertisement() {
    return (
        <div className="ads-restaurant-frame">
            <Container>
                <div className={"promo-grid"}>
                    <div className={"promo mint"}>
                        <div className={"kicker"}>Offer</div>
                        <h3>10% off your first order</h3>
                        <svg className={"deco-ic"} viewBox="0 0 24 24" fill="#fff"><path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2Z" /></svg>
                        <div className={"go"}>→</div>
                    </div>
                    <div className={"promo cyan"}>
                        <div className={"kicker"}>Shipping</div>
                        <h3>Free shipping on orders over $100</h3>
                        <svg className={"deco-ic"} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.6}>
                            <rect x="1" y="7" width="14" height="10" />
                            <path d="M15 10h4l3 3v4h-7z" />
                            <circle cx="6" cy="19" r="1.6" />
                            <circle cx="17.5" cy="19" r="1.6" />
                        </svg>
                        <div className={"go"}>→</div>
                    </div>
                    <div className={"promo pink"}>
                        <div className={"kicker"}>New</div>
                        <h3>New styles for the whole family</h3>
                        <svg className={"deco-ic"} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.6}>
                            <path d="M9 4 5 7l2 3 2-1v11h6V9l2 1 2-3-4-3c-1 1-3 1-4 0Z" />
                        </svg>
                        <div className={"go"}>→</div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
