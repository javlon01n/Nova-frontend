import { Container } from "@mui/material";

export default function InfoStrip() {
    return (
        <div className={"popular-dishes-frame"} style={{ paddingTop: 0 }}>
            <Container>
                <div className={"info-grid"}>
                    <div className={"info-card"}>
                        <div className={"ic"}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8}><rect x="1" y="7" width="14" height="10" /><path d="M15 10h4l3 3v4h-7z" /></svg>
                        </div>
                        <h4>Free Shipping</h4>
                        <p>On all orders over $100, delivered to your door.</p>
                    </div>
                    <div className={"info-card"} style={{ background: "var(--pink-500)", boxShadow: "0 16px 30px -18px rgba(255,77,141,.5)" }}>
                        <div className={"ic"}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 8v5l3 2" /></svg>
                        </div>
                        <h4>24/7 Support</h4>
                        <p>Our team is here to help with any question.</p>
                    </div>
                    <div className={"info-card"} style={{ background: "var(--mint-600)", boxShadow: "0 16px 30px -18px rgba(14,158,107,.5)" }}>
                        <div className={"ic"}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8}><path d="M4 4v6h6M20 20v-6h-6" /><path d="M5 15a8 8 0 0 0 14.5 3M19 9A8 8 0 0 0 4.5 6" /></svg>
                        </div>
                        <h4>Easy Returns</h4>
                        <p>Hassle-free returns within 5 days.</p>
                    </div>
                    <div className={"info-card"} style={{ background: "#7C5CFC", boxShadow: "0 16px 30px -18px rgba(124,92,252,.5)" }}>
                        <div className={"ic"}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                        </div>
                        <h4>Secure Payment</h4>
                        <p>Multiple safe payment options at checkout.</p>
                    </div>
                </div>
            </Container>
        </div>
    );
}
