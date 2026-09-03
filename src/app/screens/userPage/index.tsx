import { useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { Settings } from "./Settings";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import OrderService from "../../services/OrderService";
import { Order } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import "../../../css/userPage.css";

export default function UserPage() {
  const history = useHistory();
  const { authMember, likes } = useGlobals();
  const [tab, setTab] = useState<"overview" | "settings">("overview");
  const [recentOrder, setRecentOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!authMember) return;
    const service = new OrderService();
    service
      .getMyOrders({ page: 1, limit: 1, orderStatus: OrderStatus.FINISH })
      .then((data) => setRecentOrder(data[0] ?? null))
      .catch((err) => console.log(err));
  }, [authMember]);

  const recentItem = recentOrder?.orderItems?.[0];
  const recentProduct = recentItem
    ? recentOrder?.productData.find((p) => p._id === recentItem.productId)
    : undefined;
  const recentDaysAgo = recentOrder
    ? Math.max(0, Math.floor((Date.now() - new Date(recentOrder.createdAt).getTime()) / 86400000))
    : 0;
  const recentWhen = recentDaysAgo === 0 ? "Today" : recentDaysAgo === 1 ? "1 day ago" : `${recentDaysAgo} days ago`;

  if (!authMember) history.push("/")
  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Box className={"profile-cover"}>
            <Box className={"deco"} />
            <Stack className={"profile-id"} direction={"row"}>
              <Box className={"order-user-img"}>
                <img
                  src={
                    authMember?.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"}
                  className={"order-user-avatar"}
                  alt={"avatar"}
                />
                <Box className={"order-user-icon-box"} onClick={() => setTab("settings")} sx={{ cursor: "pointer" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13.5" r="3.2" /></svg>
                </Box>
              </Box>
              <Box className={"who"}>
                <span className={"order-user-name"}>{authMember?.memberNick}</span>
                {authMember?.memberDesc ? (
                  <span className={"order-user-desc"}>{authMember.memberDesc}</span>
                ) : null}
                <Box className={"who-info"}>
                  <span>📞 {authMember?.memberPhone || "no phone"}</span>
                  <span>📍 {authMember?.memberAddress || "no address"}</span>
                </Box>
              </Box>
            </Stack>
            <button className={"edit-cover-btn"} onClick={() => setTab("settings")}>Edit Profile</button>
          </Box>

          <Stack className={"stat-cards"}>
            <Box className={"stat-card"} sx={{ cursor: "pointer" }} onClick={() => history.push("/orders?tab=3")}>
              <Box className={"stat-ic stat-ic-blue"}>
                <ShoppingBagIcon sx={{ fontSize: 20 }} />
              </Box>
              <Box><strong>18</strong><span>Orders</span></Box>
            </Box>
            <Box className={"stat-card"} sx={{ cursor: "pointer" }} onClick={() => history.push("/favorites")}>
              <Box className={"stat-ic stat-ic-pink"}>
                <FavoriteBorderIcon sx={{ fontSize: 20 }} />
              </Box>
              <Box><strong>{likes.likedIds.size}</strong><span>Favorites</span></Box>
            </Box>
            <Box className={"stat-card"}>
              <Box className={"stat-ic stat-ic-orange"}>★</Box>
              <Box><strong>{authMember?.memberPoints ?? 0}</strong><span>Points</span></Box>
            </Box>
            <Box className={"stat-card"}>
              <Box className={"stat-ic stat-ic-mint"}>✓</Box>
              <Box><strong>4.9</strong><span>Rating</span></Box>
            </Box>
          </Stack>

          <Box className={"loyalty"}>
            <Box className={"loyalty-ic"}>🎁</Box>
            <Box sx={{ flex: 1 }}>
              <Box className={"top-row"}><span>Next reward at 500 points</span><span>{authMember?.memberPoints ?? 0} / 500</span></Box>
              <Box className={"bar-track"}><Box className={"bar-fill"} sx={{ width: `${Math.min(100, ((authMember?.memberPoints ?? 0) / 500) * 100)}%` }} /></Box>
            </Box>
          </Box>

          <Stack className={"mp-tabs"} direction={"row"}>
            <button className={tab === "overview" ? "mp-tab active" : "mp-tab"} onClick={() => setTab("overview")}>Overview</button>
            <button className={tab === "settings" ? "mp-tab active" : "mp-tab"} onClick={() => setTab("settings")}>Settings</button>
          </Stack>

          {tab === "overview" ? (
            <Box className={"my-page-content"}>
              <Box className={"mp-subtitle"}>Recent Order</Box>
              {recentProduct && recentItem ? (
                <Box className={"mini-card"} sx={{ maxWidth: "420px", cursor: "pointer" }} onClick={() => history.push("/orders?tab=3")}>
                  <Box className={"thumb"} style={{ backgroundImage: `url(${serverApi}/${recentProduct.productImages[0]})` }} />
                  <Box className={"txt"}>
                    <b>{recentProduct.productName}</b>
                    <span>{recentWhen} · ${recentItem.itemPrice}</span>
                  </Box>
                </Box>
              ) : (
                <Box className={"mini-card"} sx={{ maxWidth: "420px" }}>
                  <Box className={"txt"}>
                    <span>No finished orders yet.</span>
                  </Box>
                </Box>
              )}
            </Box>
          ) : (
            <Box className={"my-page-content"}>
              <Box className={"menu-name"}>Account Settings</Box>
              <Box className={"menu-content"}>
                <Settings onSaved={() => setTab("overview")} />
              </Box>
            </Box>
          )}
        </Stack>
      </Container>
    </div>
  );
}
