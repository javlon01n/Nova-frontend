import React, { useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";

const RING_THEMES = ["blue", "pink", "mint", "orange", "cyan", "lilac"];

export default function Accessories() {
    const [items, setItems] = useState<Product[]>([]);
    const history = useHistory();

    useEffect(() => {
        const product = new ProductService();
        product
            .getProducts({ page: 1, limit: 8, order: "createdAt", productCategory: ProductCategory.ACCESSORIES })
            .then((data) => setItems(data))
            .catch((err) => console.log(err));
    }, []);

    if (items.length === 0) return null;

    return (
        <div className={"accessories-frame"}>
            <Container>
                <span className={"eyebrow-lbl"}>Finishing Touches</span>
                <Box className={"category-title"}>Shop Accessories</Box>
                <Stack className={"accessories-row"} flexDirection={"row"} flexWrap={"wrap"}>
                    {items.map((item, index) => (
                        <div
                            key={item._id}
                            className={`accessory-bubble theme-${RING_THEMES[index % RING_THEMES.length]}`}
                            onClick={() => history.push(`/products/${item._id}`)}
                        >
                            <div className={"bubble-ring"}>
                                <div
                                    className={"bubble-photo"}
                                    style={{ backgroundImage: `url(${serverApi}/${item.productImages[0]})` }}
                                />
                            </div>
                            <span className={"bubble-name"}>{item.productName}</span>
                            <span className={"bubble-price"}>${item.productPrice}</span>
                        </div>
                    ))}
                </Stack>
            </Container>
        </div>
    );
}
