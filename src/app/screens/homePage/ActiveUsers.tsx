import React, { useEffect, useState } from "react";
import { Box, Container } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useHistory } from "react-router-dom";
import MarqueeRow from "../../components/MarqueeRow";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { getDefaultVariant } from "../../../lib/productVariant";

interface ActiveUsersProps {
    onAdd: (item: CartItem) => void
}

export default function ActiveUsers(props: ActiveUsersProps) {
    const { onAdd } = props;
    const [womenItems, setWomenItems] = useState<Product[]>([]);
    const { likedIds, toggleLike } = useGlobals().likes;
    const history = useHistory();

    useEffect(() => {
        const product = new ProductService();
        product.getProducts({ page: 1, limit: 10, order: "productViews", productCollection: ProductCollection.WOMAN })
            .then((data) => setWomenItems(data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className={"active-users-frame"}>
            <Container>
                <Box className={"campaign"}>
                    <span className="eyebrow-lbl">For Women</span>
                    <Box className={"category-title"}>Women's Clothing</Box>
                    <MarqueeRow
                        className={"cards-marquee"}
                        direction={"right"}
                        speed={18}
                        items={womenItems}
                        getKey={(item) => item._id}
                        renderItem={(item) => {
                          const variant = getDefaultVariant(item);
                          const inStock = !!variant && variant.stock > 0;
                          return (
                            <div className={"marquee-item"}>
                            <div className={"card"} onDoubleClick={() => history.push(`/products/${item._id}`)}>
                                <div className={"card-media"} style={{ backgroundImage: `url(${serverApi}/${item.productImages[0]})` }}>
                                    <button className={likedIds.has(item._id) ? "wish-fab on" : "wish-fab"} onClick={(e) => { e.stopPropagation(); toggleLike(item._id); }} onDoubleClick={(e) => e.stopPropagation()}>
                                        <FavoriteBorderIcon sx={{ fontSize: 16 }} />
                                    </button>
                                    <button className={"cart-fab"} disabled={!inStock} onClick={(e) => {
                                        e.stopPropagation();
                                        if (!variant || !inStock) return;
                                        onAdd({
                                            _id: item._id, quantity: 1, name: item.productName, price: item.productPrice, image: item.productImages[0],
                                            size: variant.size, color: variant.color, colorHex: variant.colorHex, maxStock: variant.stock,
                                        });
                                    }} onDoubleClick={(e) => e.stopPropagation()}>
                                        <ShoppingBagIcon sx={{ fontSize: 16 }} />
                                    </button>
                                </div>
                                <div className={"card-body"}>
                                    <h3>{item.productName}</h3>
                                    <div className={"card-meta"}>
                                        <span className={"stars"}>★★★★☆ <i>({item.productViews ?? 0})</i></span>
                                        <span className={"price"}><b>${item.productPrice}</b></span>
                                    </div>
                                </div>
                            </div>
                            </div>
                          );
                        }}
                    />
                </Box>
            </Container>
        </div>
    );
}
