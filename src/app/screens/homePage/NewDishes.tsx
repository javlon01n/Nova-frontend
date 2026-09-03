import React, { useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useHistory } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";

interface NewDishesProps {
    onAdd: (item: CartItem) => void
}

export default function NewDishes(props: NewDishesProps) {
    const { onAdd } = props;
    const [menItems, setMenItems] = useState<Product[]>([]);
    const { likedIds, toggleLike } = useGlobals().likes;
    const history = useHistory();

    useEffect(() => {
        const product = new ProductService();
        product.getProducts({ page: 1, limit: 4, order: "productViews", productCollection: ProductCollection.MAN })
            .then((data) => setMenItems(data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className={"new-products-frame"}>
            <Container>
                <Box className={"campaign-blue"}>
                    <span className="eyebrow-lbl">For Man</span>
                    <Box className={"category-title"}>Men's Clothing</Box>
                    <Stack className={"cards-frame"} flexDirection={"row"} flexWrap={"wrap"}>
                        {menItems.map((item) => (
                            <div key={item._id} className={"card"} onClick={() => history.push(`/products/${item._id}`)}>
                                <div className={"card-media"} style={{ backgroundImage: `url(${serverApi}/${item.productImages[0]})` }}>
                                    <button className={likedIds.has(item._id) ? "wish-fab on" : "wish-fab"} onClick={(e) => { e.stopPropagation(); toggleLike(item._id); }}>
                                        <FavoriteBorderIcon sx={{ fontSize: 16 }} />
                                    </button>
                                    <button className={"cart-fab"} onClick={(e) => {
                                        e.stopPropagation();
                                        onAdd({ _id: item._id, quantity: 1, name: item.productName, price: item.productPrice, image: item.productImages[0] });
                                    }}>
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
                        ))}
                    </Stack>
                </Box>
            </Container>
        </div>
    );
}
