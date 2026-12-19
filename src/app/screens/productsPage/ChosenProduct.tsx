import React, { useEffect, useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Divider from "../../components/divider";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { useParams } from "react-router-dom"; // @ts-ignore
import { FreeMode, Navigation, Thumbs } from "swiper";
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/free-mode";
//@ts-ignore
import "swiper/css/navigation";
//@ts-ignore
import "swiper/css/thumbs";



import { useDispatch } from 'react-redux'
import { Dispatch } from '@reduxjs/toolkit'
import { setChosenProduct, setRestaurant } from './slice'

import { useSelector } from 'react-redux'
import { createSelector } from 'reselect'
import { retrieveChosenProduct, retrieveRestaurant } from './selector'
import { Product, ProductVariant } from "../../../lib/types/product";
import { ProductCategory, ProductCollection, ProductSize } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE*/
const actionDispatch = (dispatch: Dispatch) => ({
  setRestaurant: (data: Member) => dispatch(setRestaurant(data)),
  setChosenProduct: (data: Product | null) => dispatch(setChosenProduct(data)),
})



/** REDUX SELECTOR */
const restaurantRetriever = createSelector(retrieveRestaurant, (restaurant) => ({ restaurant })) //9
const chosenProductRetriever = createSelector(retrieveChosenProduct, (chosenProduct) => ({ chosenProduct })) //9


const SIZE_ORDER: ProductSize[] = [
  ProductSize.XS,
  ProductSize.S,
  ProductSize.M,
  ProductSize.L,
  ProductSize.XL,
  ProductSize.XXL,
  ProductSize.KIDS_2T,
  ProductSize.KIDS_3T,
  ProductSize.KIDS_4T,
  ProductSize.KIDS_5T,
  ProductSize.KIDS_6,
  ProductSize.KIDS_7,
  ProductSize.KIDS_8,
  ProductSize.KIDS_10,
  ProductSize.KIDS_12,
  ProductSize.KIDS_14,
  ProductSize.SHOE_EU35,
  ProductSize.SHOE_EU36,
  ProductSize.SHOE_EU37,
  ProductSize.SHOE_EU38,
  ProductSize.SHOE_EU39,
  ProductSize.SHOE_EU40,
  ProductSize.SHOE_EU41,
  ProductSize.SHOE_EU42,
  ProductSize.SHOE_EU43,
  ProductSize.SHOE_EU44,
  ProductSize.SHOE_EU45,
  ProductSize.SHOE_EU46,
  ProductSize.SHOE_EU47,
  ProductSize.ONE_SIZE,
];

const MEN_SIZE_CHART: ProductSize[] = [ProductSize.M, ProductSize.L, ProductSize.XL, ProductSize.XXL];
const WOMEN_SIZE_CHART: ProductSize[] = [ProductSize.XS, ProductSize.S, ProductSize.M, ProductSize.L, ProductSize.XL, ProductSize.XXL];
const KIDS_SIZE_CHART: ProductSize[] = [
  ProductSize.KIDS_2T,
  ProductSize.KIDS_3T,
  ProductSize.KIDS_4T,
  ProductSize.KIDS_5T,
  ProductSize.KIDS_6,
  ProductSize.KIDS_7,
  ProductSize.KIDS_8,
  ProductSize.KIDS_10,
  ProductSize.KIDS_12,
  ProductSize.KIDS_14,
];
// EU shoe sizing — men's and women's scales differ for the same fit, so they're separate charts
const MEN_SHOE_SIZE_CHART: ProductSize[] = [
  ProductSize.SHOE_EU39,
  ProductSize.SHOE_EU40,
  ProductSize.SHOE_EU41,
  ProductSize.SHOE_EU42,
  ProductSize.SHOE_EU43,
  ProductSize.SHOE_EU44,
  ProductSize.SHOE_EU45,
  ProductSize.SHOE_EU46,
  ProductSize.SHOE_EU47,
];
const WOMEN_SHOE_SIZE_CHART: ProductSize[] = [
  ProductSize.SHOE_EU35,
  ProductSize.SHOE_EU36,
  ProductSize.SHOE_EU37,
  ProductSize.SHOE_EU38,
  ProductSize.SHOE_EU39,
  ProductSize.SHOE_EU40,
  ProductSize.SHOE_EU41,
  ProductSize.SHOE_EU42,
];
const ONE_SIZE_CHART: ProductSize[] = [ProductSize.ONE_SIZE];

interface ChosenProductProps {
  onAdd: (item: CartItem) => void
}

export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setRestaurant, setChosenProduct } = actionDispatch(useDispatch());

  const { chosenProduct } = useSelector(chosenProductRetriever)
  const { restaurant } = useSelector(restaurantRetriever)

  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => {
    setChosenProduct(null);
    setSelectedSize(null);
    setSelectedColor(null);

    const product = new ProductService();
    product.getProduct(productId)
      .then((data) => {
        setChosenProduct(data)
      })
      .catch((err) => console.log(err))

    const member = new MemberService();
    member.getRestaurant()
      .then((data) => { setRestaurant(data) })
      .catch()

  }, [productId])

  if (!chosenProduct) {
    return (
      <div className={"chosen-product"}>
        <Box className={"title"}>Product Detail</Box>
        <Container className={"product-loading"}>
          <div className={"loading-spinner"} />
        </Container>
      </div>
    );
  }

  const variants: ProductVariant[] = chosenProduct.productVariants || [];
  const existingSizes = SIZE_ORDER.filter((size) => variants.some((v) => v.size === size));
  const isShoe = chosenProduct.productCategory === ProductCategory.SHOES;
  const isOneSizeCategory =
    chosenProduct.productCategory === ProductCategory.BAGS ||
    chosenProduct.productCategory === ProductCategory.ACCESSORIES;
  const hasKidsVariant = variants.some((v) => KIDS_SIZE_CHART.includes(v.size));
  const hasXsOrS = variants.some((v) => v.size === ProductSize.XS || v.size === ProductSize.S);
  const fullSizeChart = isShoe
    ? (chosenProduct.productCollection === ProductCollection.WOMAN ? WOMEN_SHOE_SIZE_CHART : MEN_SHOE_SIZE_CHART)
    : isOneSizeCategory
    ? ONE_SIZE_CHART
    : hasKidsVariant
    ? KIDS_SIZE_CHART
    : hasXsOrS
    ? WOMEN_SIZE_CHART
    : MEN_SIZE_CHART;
  const activeSize = (selectedSize && existingSizes.includes(selectedSize) ? selectedSize : existingSizes[0]) ?? null;
  const allColors: ProductVariant[] = variants.filter(
    (v, index) => variants.findIndex((other) => other.color === v.color) === index,
  );
  const activeColorVariant =
    variants.find((v) => v.size === activeSize && v.color === selectedColor) ||
    variants.find((v) => v.color === selectedColor) ||
    variants.find((v) => v.size === activeSize) ||
    allColors[0] ||
    null;
  const activeColor = activeColorVariant?.color ?? null;
  const availableStock = activeColorVariant?.stock ?? 0;

  const STOCK_BAR_CAP = 20;
  const stockTier: "empty" | "low" | "mid" | "high" =
    availableStock === 0 ? "empty" : availableStock <= 5 ? "low" : availableStock <= 15 ? "mid" : "high";
  const stockLabel =
    stockTier === "empty"
      ? "Currently out of stock"
      : stockTier === "low"
      ? `Only ${availableStock} left — order soon!`
      : `${availableStock} in stock`;
  const stockFillPct = Math.min((availableStock / STOCK_BAR_CAP) * 100, 100);
  const StockIcon =
    stockTier === "empty" ? Inventory2OutlinedIcon : stockTier === "low" ? LocalFireDepartmentOutlinedIcon : stockTier === "mid" ? Inventory2OutlinedIcon : CheckCircleOutlineIcon;

  const handleSizeSelect = (size: ProductSize) => {
    setSelectedSize(size);
    const firstColorForSize = variants.find((v) => v.size === size);
    setSelectedColor(firstColorForSize ? firstColorForSize.color : null);
  };

  return (
    <div className={"chosen-product"}>
      <Box className={"title"}>Product Detail</Box>
      <Container className={"product-container"}>
        <Stack className={"chosen-product-slider"}>
          <Swiper
            loop={true}
            spaceBetween={10}
            navigation={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenProduct?.productImages.map(
              (ele: string, index: number) => {
                const imagePath = `${serverApi}/${ele}`
                return (
                  <SwiperSlide key={index}>
                    <img className="slider-image" src={imagePath} />
                  </SwiperSlide>
                );
              },
            )}
          </Swiper>
        </Stack>
        <Stack className={"chosen-product-info"}>
          <Box className={"info-box"}>
            <strong className={"product-name"}>{chosenProduct?.productName}</strong>
            <span className={"resto-name"}>{restaurant?.memberNick}</span>
            <span className={"resto-name"}>{restaurant?.memberPhone}</span>
            <Box className={"rating-box"}>
              <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
              <div className={"evaluation-box"}>
                <div className={"product-view"}>
                  <RemoveRedEyeIcon sx={{ mr: "10px" }} />
                  <span>{chosenProduct?.productViews}</span>
                </div>
              </div>
            </Box>
            <p className={"product-desc"}>{chosenProduct?.productDesc}</p>

            {existingSizes.length > 0 ? (
              <>
                <div className={"option-group"}>
                  <span className={"option-label"}>Size: <b>{activeSize}</b></span>
                  <div className={"size-row"}>
                    {fullSizeChart.map((size) => {
                      const isExisting = existingSizes.includes(size);
                      return (
                        <button
                          key={size}
                          className={size === activeSize ? "size-chip active" : "size-chip"}
                          disabled={!isExisting}
                          onClick={() => { if (isExisting) handleSizeSelect(size); }}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={"option-group"}>
                  <span className={"option-label"}>Color: <b>{activeColor}</b></span>
                  <div className={"color-row"}>
                    {allColors.map((variant) => (
                      <button
                        key={variant.color}
                        className={variant.color === activeColor ? "color-swatch active" : "color-swatch"}
                        style={{ background: variant.colorHex }}
                        title={variant.color}
                        onClick={() => setSelectedColor(variant.color)}
                      />
                    ))}
                  </div>
                </div>

                <div className={`stock-meter ${stockTier}`}>
                  <div className={"stock-meter-header"}>
                    <StockIcon sx={{ fontSize: 18 }} />
                    <span>{stockLabel}</span>
                  </div>
                  <div className={"stock-meter-track"}>
                    <div className={"stock-meter-fill"} style={{ width: `${stockFillPct}%` }} />
                  </div>
                </div>
              </>
            ) : (
              <div className={"option-group"}>
                <span className={"option-label"}>This product currently has no sizes in stock.</span>
              </div>
            )}

            <Divider height="1" width="100%" bg="#000000" />
            <div className={"product-price"}>
              <span>Price:</span>
              <span>{chosenProduct.productPrice}</span>
            </div>
            <div className={"button-box"}>
              <Button variant="contained"
                disabled={!activeSize || !activeColor}
                onClick={(e) => {
                  if (!activeSize || !activeColor || !activeColorVariant) return;
                  onAdd({
                    _id: chosenProduct._id,
                    quantity: 1,
                    name: chosenProduct.productName,
                    price: chosenProduct.productPrice,
                    image: chosenProduct.productImages[0],
                    size: activeSize,
                    color: activeColor,
                    colorHex: activeColorVariant.colorHex,
                    maxStock: availableStock,
                  })
                  e.stopPropagation();
                }}
              >Add To Basket</Button>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
