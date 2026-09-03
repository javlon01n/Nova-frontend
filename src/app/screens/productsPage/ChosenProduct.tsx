import React, { useEffect, useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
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
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE*/
const actionDispatch = (dispatch: Dispatch) => ({
  setRestaurant: (data: Member) => dispatch(setRestaurant(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
})



/** REDUX SELECTOR */
const restaurantRetriever = createSelector(retrieveRestaurant, (restaurant) => ({ restaurant })) //9
const chosenProductRetriever = createSelector(retrieveChosenProduct, (chosenProduct) => ({ chosenProduct })) //9


const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];
const COLOR_OPTIONS = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "White", hex: "#ffffff" },
  { name: "Navy", hex: "#1d4ed8" },
  { name: "Red", hex: "#e11d48" },
  { name: "Beige", hex: "#d8c7a1" },
  { name: "Olive", hex: "#6b7a4f" },
];

interface ChosenProductProps {
  onAdd: (item: CartItem) => void
}

export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setRestaurant, setChosenProduct } = actionDispatch(useDispatch());

  const { chosenProduct } = useSelector(chosenProductRetriever)
  const { restaurant } = useSelector(restaurantRetriever)

  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [selectedColor, setSelectedColor] = useState<string>(COLOR_OPTIONS[0].name);

  useEffect(() => {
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

  }, [])

  if (!chosenProduct) return null;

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

            <div className={"option-group"}>
              <span className={"option-label"}>Size: <b>{selectedSize}</b></span>
              <div className={"size-row"}>
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    className={size === selectedSize ? "size-chip active" : "size-chip"}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className={"option-group"}>
              <span className={"option-label"}>Color: <b>{selectedColor}</b></span>
              <div className={"color-row"}>
                {COLOR_OPTIONS.map((color) => (
                  <button
                    key={color.name}
                    className={color.name === selectedColor ? "color-swatch active" : "color-swatch"}
                    style={{ background: color.hex }}
                    title={color.name}
                    onClick={() => setSelectedColor(color.name)}
                  />
                ))}
              </div>
            </div>

            <Divider height="1" width="100%" bg="#000000" />
            <div className={"product-price"}>
              <span>Price:</span>
              <span>{chosenProduct.productPrice}</span>
            </div>
            <div className={"button-box"}>
              <Button variant="contained"
                onClick={(e) => {
                  onAdd({
                    _id: chosenProduct._id,
                    quantity: 1,
                    name: chosenProduct.productName,
                    price: chosenProduct.productPrice,
                    image: chosenProduct.productImages[0]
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
