import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import { getDefaultVariant } from "../../../lib/productVariant";
//@ts-ignore
import "../../../css/products.css";

interface FavoritesPageProps {
    onAdd: (item: CartItem) => void
}

export default function FavoritesPage(props: FavoritesPageProps) {
    const { onAdd } = props;
    const { likes } = useGlobals();
    const { likedIds, toggleLike } = likes;
    const [items, setItems] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [sortOrder, setSortOrder] = useState<"createdAt" | "productPrice" | "productViews">("createdAt");
    const history = useHistory();

    useEffect(() => {
        const ids = Array.from(likedIds);
        if (ids.length === 0) {
            setItems([]);
            setLoading(false);
            return;
        }
        const service = new ProductService();
        setLoading(true);
        Promise.all(ids.map((id) => service.getProduct(id).catch(() => null)))
            .then((results) => setItems(results.filter((p): p is Product => !!p)))
            .finally(() => setLoading(false));
    }, [likedIds]);

    const sortedItems = useMemo(() => {
        const copy = [...items];
        if (sortOrder === "productPrice") copy.sort((a, b) => a.productPrice - b.productPrice);
        else if (sortOrder === "productViews") copy.sort((a, b) => (b.productViews ?? 0) - (a.productViews ?? 0));
        else copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        return copy;
    }, [items, sortOrder]);

    const goToCollection = (collection: ProductCollection) => {
        history.push(`/products?collection=${collection}`);
    };

    return (
        <div className={"products-page"}>
          <div className={"products"}>
            <Container>
                <Stack flexDirection={"column"} alignItems={"center"}>
                    <Stack className={"avatar-big-box"}>
                        <Stack className={"prod-hero"}>
                            <Box>
                                <p className={"prod-hero-title"}>My Favorites</p>
                                <p className={"prod-hero-sub"}>{likedIds.size} item{likedIds.size === 1 ? "" : "s"} you've liked</p>
                            </Box>
                        </Stack>
                    </Stack>

                    <div className={"filter-row"}>
                        <Stack className={"dishes-filter-box"}>
                            <Button
                                variant={"contained"}
                                className={"order"}
                                color={sortOrder === "createdAt" ? "primary" : "secondary"}
                                onClick={() => setSortOrder("createdAt")}
                            >
                                New
                            </Button>
                            <Button
                                variant={"contained"}
                                className={"order"}
                                color={sortOrder === "productPrice" ? "primary" : "secondary"}
                                onClick={() => setSortOrder("productPrice")}
                            >
                                Price
                            </Button>
                            <Button
                                variant={"contained"}
                                className={"order"}
                                color={sortOrder === "productViews" ? "primary" : "secondary"}
                                onClick={() => setSortOrder("productViews")}
                            >
                                Views
                            </Button>
                        </Stack>

                        <div className={"category-main"}>
                            <Button className={"cat-chip"} variant={"contained"} color={"secondary"}
                                startIcon={<span className={"chip-dot"} style={{ background: "var(--blue-600)" }} />}
                                onClick={() => goToCollection(ProductCollection.MAN)}>
                                Men
                            </Button>
                            <Button className={"cat-chip"} variant={"contained"} color={"secondary"}
                                startIcon={<span className={"chip-dot"} style={{ background: "var(--pink-500)" }} />}
                                onClick={() => goToCollection(ProductCollection.WOMAN)}>
                                Women
                            </Button>
                            <Button className={"cat-chip"} variant={"contained"} color={"secondary"}
                                startIcon={<span className={"chip-dot"} style={{ background: "var(--yellow-500)" }} />}
                                onClick={() => goToCollection(ProductCollection.KIDS)}>
                                Kids
                            </Button>
                            <Button className={"cat-chip"} variant={"contained"} color={"secondary"}
                                startIcon={<span className={"chip-dot"} style={{ background: "var(--orange-500)" }} />}
                                onClick={() => history.push("/products?onSale=true")}>
                                Sale
                            </Button>
                            <Button className={"cat-chip"} variant={"contained"} color={"primary"}
                                startIcon={<span className={"chip-dot"} style={{ background: "rgba(255,255,255,.6)" }} />}>
                                Favorites
                            </Button>
                        </div>
                    </div>

                    <Stack className={"list-category-section"}>
                        <Stack className={"product-wrapper"}>
                            {!loading && sortedItems.length === 0 ? (
                                <Box className="no-data">You haven't liked any products yet.</Box>
                            ) : (
                                sortedItems.map((product) => {
                                  const variant = getDefaultVariant(product);
                                  const inStock = !!variant && variant.stock > 0;
                                  return (
                                    <Stack key={product._id} className={"product-card"} onClick={() => history.push(`/products/${product._id}`)}>
                                        <Stack
                                            className={"product-img"}
                                            sx={{ backgroundImage: `url(${serverApi}/${product.productImages[0]})` }}
                                        >
                                            <button className={"wish-fab on"} onClick={(e) => { e.stopPropagation(); toggleLike(product._id); }}>
                                                <FavoriteBorderIcon sx={{ fontSize: 16 }} />
                                            </button>
                                            <button className={"cart-fab"} disabled={!inStock}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    if (!variant || !inStock) return;
                                                    onAdd({
                                                        _id: product._id,
                                                        quantity: 1,
                                                        name: product.productName,
                                                        price: product.productPrice,
                                                        image: product.productImages[0],
                                                        size: variant.size,
                                                        color: variant.color,
                                                        colorHex: variant.colorHex,
                                                        maxStock: variant.stock,
                                                    });
                                                }}
                                            >
                                                <ShoppingBagIcon sx={{ fontSize: 16 }} />
                                            </button>
                                        </Stack>
                                        <Box className={"product-desc"}>
                                            <span className={"product-title"}>{product.productName}</span>
                                            <div className={"card-meta"}>
                                                <span className={"stars"}>★★★★☆ <i>({product.productViews})</i></span>
                                                <span className={"price"}><b>${product.productPrice}</b></span>
                                            </div>
                                        </Box>
                                    </Stack>
                                  );
                                })
                            )}
                        </Stack>
                    </Stack>
                </Stack>
            </Container>
          </div>
        </div>
    );
}
