import React, { useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useHistory } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { getDefaultVariant } from "../../../lib/productVariant";

interface PopularDishesProps {
    onAdd: (item: CartItem) => void
}

export default function PopularDishes(props: PopularDishesProps) {
    const { onAdd } = props;
    const [saleItems, setSaleItems] = useState<Product[]>([]);
    const { likedIds, toggleLike } = useGlobals().likes;
    const history = useHistory();

    useEffect(() => {
        const product = new ProductService();
        product.getProducts({ page: 1, limit: 4, order: "productViews", onSale: true })
            .then((data) => setSaleItems(data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="popular-dishes-frame">
            <Container>
                <Stack className="popular-section">
                    <span className="eyebrow-lbl">Hot Right Now</span>
                    <Box className="category-title">Sale — Up to 70% Off</Box>
                    <Stack className="cards-frame" flexDirection={"row"} flexWrap={"wrap"}>
                        {saleItems.map((item) => {
                            const hasDiscount = !!item.productOriginalPrice && item.productOriginalPrice > item.productPrice;
                            const percentOff = hasDiscount
                                ? Math.round(100 - (item.productPrice / (item.productOriginalPrice as number)) * 100)
                                : 0;
                            const variant = getDefaultVariant(item);
                            const inStock = !!variant && variant.stock > 0;
                            return (
                                <div className={"card"} key={item._id} onClick={() => history.push(`/products/${item._id}`)}>
                                    <div className={"card-media"} style={{ backgroundImage: `url(${serverApi}/${item.productImages[0]})` }}>
                                        {hasDiscount ? <span className={"tag"}>-{percentOff}%</span> : null}
                                        <button className={likedIds.has(item._id) ? "wish-fab on" : "wish-fab"} onClick={(e) => { e.stopPropagation(); toggleLike(item._id); }}>
                                            <FavoriteBorderIcon sx={{ fontSize: 16 }} />
                                        </button>
                                        <button className={"cart-fab"} disabled={!inStock} onClick={(e) => {
                                            e.stopPropagation();
                                            if (!variant || !inStock) return;
                                            onAdd({
                                                _id: item._id, quantity: 1, name: item.productName, price: item.productPrice, image: item.productImages[0],
                                                size: variant.size, color: variant.color, colorHex: variant.colorHex, maxStock: variant.stock,
                                            });
                                        }}>
                                            <ShoppingBagIcon sx={{ fontSize: 16 }} />
                                        </button>
                                    </div>
                                    <div className={"card-body"}>
                                        <h3>{item.productName}</h3>
                                        <div className={"card-meta"}>
                                            <span className={"stars"}>★★★★☆ <i>({item.productViews ?? 0})</i></span>
                                            <span className={"price"}>
                                                {hasDiscount ? <s>${item.productOriginalPrice}</s> : null}
                                                <b>${item.productPrice}</b>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </Stack>
                </Stack>
            </Container>
        </div>
    );
}
