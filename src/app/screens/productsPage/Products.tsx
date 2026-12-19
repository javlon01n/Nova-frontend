import React, { ChangeEvent, useEffect, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useDispatch } from 'react-redux'
import { Dispatch } from '@reduxjs/toolkit'
import { setProducts } from './slice'

import { useSelector } from 'react-redux'
import { createSelector } from 'reselect'
import { retrieveProducts } from './selector'
import { Product, ProductInquiry } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import { getDefaultVariant } from "../../../lib/productVariant";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";





/** REDUX SLICE*/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
})



/** REDUX SLICE and SELECTOR */
const productsRetriever = createSelector(retrieveProducts, (products) => ({ products })) //9




interface ProductsProps {
  onAdd: (item: CartItem) => void
}

export default function Products(props: ProductsProps) {
  const { onAdd } = props
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever)

  //**STATES */
  const [productSearch, setProductSearch] = useState<ProductInquiry>(() => {
    const params = new URLSearchParams(window.location.search);
    const collectionParam = params.get("collection");
    const searchParam = params.get("search") ?? "";
    const onSaleParam = params.get("onSale") === "true";
    const isValidCollection = Object.values(ProductCollection).includes(collectionParam as ProductCollection);

    return {
      page: 1,
      limit: 8,
      order: "createdAt",
      productCollection: onSaleParam ? undefined : isValidCollection ? (collectionParam as ProductCollection) : (searchParam ? undefined : ProductCollection.MAN),
      onSale: onSaleParam,
      search: searchParam
    };
  })


  const [searchText, setSearchText] = useState<string>(() => new URLSearchParams(window.location.search).get("search") ?? "")
  const { likedIds, toggleLike } = useGlobals().likes
  const history = useHistory()


  //**USEEFFECT */

  useEffect(() => {
    const product = new ProductService();

    product.getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));

  }, [productSearch])

  useEffect(() => {
    if (searchText === "") {
      productSearch.search = "";
      setProductSearch({ ...productSearch })
    }
  }, [searchText])

  //** HANDLERS */

  const searchCollectionHandler = (collection: ProductCollection) => {
    productSearch.page = 1;
    productSearch.productCollection = collection;
    productSearch.onSale = false;

    setProductSearch({ ...productSearch })
  }


  const searchSaleHandler = () => {
    productSearch.page = 1;
    productSearch.productCollection = undefined;
    productSearch.onSale = true;

    setProductSearch({ ...productSearch })
  }


  const searchOrderHandler = (order: string) => {
    productSearch.page = 1;
    productSearch.order = order;

    setProductSearch({ ...productSearch })
  }


  const searchProductHandler = () => {
    productSearch.search = searchText;
    setProductSearch({ ...productSearch });
  }


  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    productSearch.page = value;
    setProductSearch({ ...productSearch })
  }

  const chooseDishHandler = (id: string) => {
    history.push(`/products/${id}`)
  }

  return (
    <div className={"products"}>
      <Container>
        <Stack flexDirection={"column"} alignItems={"center"}>
          <Stack className={"avatar-big-box"}>
            <Stack className={"prod-hero"}>
              <Box>
                <p className={"prod-hero-title"}>All Products</p>
                <p className={"prod-hero-sub"}>Quick filter &amp; search across our full collection</p>
              </Box>
              <Stack className={"single-search-big-box"}>
                <input
                  type={"search"}
                  className={"single-search-input"}
                  name={"singleResearch"}
                  placeholder={"Search products (e.g. jacket, dress)"}
                  value={searchText}
                  onChange={(e) => { setSearchText(e.target.value) }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      searchProductHandler()
                    }
                  }}
                />
                <Button
                  className={"single-button-search"}
                  variant="contained"
                  endIcon={<SearchIcon />}
                  onClick={() => { searchProductHandler() }}
                >
                  Search
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <div className={"filter-row"}>
            <Stack className={"dishes-filter-box"}>
              <Button
                variant={"contained"}
                className={"order"}
                color={productSearch.order === "createdAt" ? "primary" : "secondary"}
                onClick={() => { searchOrderHandler("createdAt") }}
              >
                New
              </Button>
              <Button
                variant={"contained"}
                className={"order"}
                color={productSearch.order === "productPrice" ? "primary" : "secondary"}
                onClick={() => { searchOrderHandler("productPrice") }}
              >
                Price
              </Button>
              <Button
                variant={"contained"}
                className={"order"}
                color={productSearch.order === "productViews" ? "primary" : "secondary"}
                onClick={() => { searchOrderHandler("productViews") }}
              >
                Views
              </Button>
            </Stack>

            <div className={"category-main"}>
              <Button className={"cat-chip"} variant={"contained"} color={productSearch.productCollection === ProductCollection.MAN ? "primary" : "secondary"}
                startIcon={<span className={"chip-dot"} style={{ background: productSearch.productCollection === ProductCollection.MAN ? "rgba(255,255,255,.6)" : "var(--blue-600)" }} />}
                onClick={() => { searchCollectionHandler(ProductCollection.MAN) }}>
                Men
              </Button>
              <Button className={"cat-chip"} variant={"contained"} color={productSearch.productCollection === ProductCollection.WOMAN ? "primary" : "secondary"}
                startIcon={<span className={"chip-dot"} style={{ background: productSearch.productCollection === ProductCollection.WOMAN ? "rgba(255,255,255,.6)" : "var(--pink-500)" }} />}
                onClick={() => { searchCollectionHandler(ProductCollection.WOMAN) }}>
                Women
              </Button>
              <Button className={"cat-chip"} variant={"contained"} color={productSearch.productCollection === ProductCollection.KIDS ? "primary" : "secondary"}
                startIcon={<span className={"chip-dot"} style={{ background: productSearch.productCollection === ProductCollection.KIDS ? "rgba(255,255,255,.6)" : "var(--yellow-500)" }} />}
                onClick={() => { searchCollectionHandler(ProductCollection.KIDS) }}>
                Kids
              </Button>
              <Button className={"cat-chip"} variant={"contained"} color={productSearch.onSale ? "primary" : "secondary"}
                startIcon={<span className={"chip-dot"} style={{ background: productSearch.onSale ? "rgba(255,255,255,.6)" : "var(--orange-500)" }} />}
                onClick={() => { searchSaleHandler() }}>
                Sale
              </Button>
              <Button className={"cat-chip"} variant={"contained"} color={"secondary"}
                startIcon={<span className={"chip-dot"} style={{ background: "#e8394a" }} />}
                onClick={() => { history.push("/favorites") }}>
                Favorites
              </Button>
            </div>
          </div>

          <Stack className={"list-category-section"}>
            <Stack className={"product-wrapper"}>
              {products.length !== 0 ? (
                products.map((product: Product) => {
                  const imagePath = `${serverApi}/${product.productImages[0]}`
                  const variant = getDefaultVariant(product);
                  const inStock = !!variant && variant.stock > 0;
                  return (
                    <Stack key={product._id} className={"product-card"} onClick={() => { chooseDishHandler(product._id) }} >
                      <Stack
                        className={"product-img"}
                        sx={{ backgroundImage: `url(${imagePath})` }}
                      >
                        <button className={likedIds.has(product._id) ? "wish-fab on" : "wish-fab"} onClick={(e) => { e.stopPropagation(); toggleLike(product._id); }}>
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
                            })
                          }}
                        >
                          <ShoppingBagIcon sx={{ fontSize: 16 }} />
                        </button>
                      </Stack>
                      <Box className={"product-desc"}>
                        <span className={"product-title"}>
                          {product.productName}
                        </span>
                        <div className={"card-meta"}>
                          <span className={"stars"}>★★★★☆ <i>({product.productViews})</i></span>
                          <span className={"price"}><b>${product.productPrice}</b></span>
                        </div>
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <Box className="no-data">Products are not available!</Box>
              )}
            </Stack>
          </Stack>

          <Stack className={"pagination-section"}>
            <Pagination
              count={products.length !== 0 ? productSearch.page + 1 : productSearch.page}
              page={productSearch.page}
              renderItem={(item) => (
                <PaginationItem
                  components={{
                    previous: ArrowBackIcon,
                    next: ArrowForwardIcon,
                  }}
                  {...item}
                  color={"secondary"}
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>

      <div className={"brands-logo"}>
        <Container className={"family-brands"}>
          <span className={"eyebrow-lbl"}>Collections</span>
          <Box className={"category-title"}>Shop by Collection</Box>
          <Stack className={"brand-list"}>
            <Box className={"review-box"}>
              <img src={"/img/af04480718ce79560a3963f37d2189f6211ee661_1024_1024.jpeg"} alt="Men" />
            </Box>
            <Box className={"review-box"}>
              <img src={"/img/0403b9beee03f34da86dd2f53c82b52909dd0c67_original.jpeg"} alt="Women" />
            </Box>
            <Box className={"review-box"}>
              <img src={"/img/7177e28c22dbf4b59de3a6227d19c8204d9feb4a_original.jpeg"} alt="Kids" />
            </Box>
            <Box className={"review-box"}>
              <img src={"/img/045708ED-2F7D-4844-B397-2810014F2173.webp"} alt="New Arrivals" />
            </Box>
          </Stack>
        </Container>
      </div>

      <div className={"address"}>
        <Container>
          <Stack className={"address-area"}>
            <span className={"eyebrow-lbl"}>Visit Us</span>
            <Box className={"title"}>Our Store</Box>
            <iframe
              style={{ marginTop: "40px" }}
              src="https://maps.google.com/maps?q=Costco+Wholesale+Songdo+Branch,+230%EB%B2%88%EA%B8%B8+60+Convensia-daero,+Yeonsu-gu,+Incheon,+South+Korea&output=embed"
              width="1320"
              height="420"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Stack>
        </Container>
      </div>
    </div>
  );
}
