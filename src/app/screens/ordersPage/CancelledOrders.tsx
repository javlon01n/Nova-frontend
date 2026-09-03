import React from "react";
import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders } from "./selector";

import { serverApi } from "../../../lib/config";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { OrderStatus } from "../../../lib/enums/order.enum";

/**REDUX SLICE & SELECTOR */

const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders }),
);

interface ReturnedRow {
  item: OrderItem;
  product: Product;
}

export default function CancelledOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  const returnedRows: ReturnedRow[] = (finishedOrders ?? []).flatMap((order: Order) =>
    (order.orderItems ?? [])
      .filter((item: OrderItem) => item.itemStatus === OrderStatus.CANCEL)
      .map((item: OrderItem) => ({
        item,
        product: order.productData.find((p: Product) => p._id === item.productId) as Product,
      })),
  );

  return (
    <TabPanel value={"4"}>
      <Stack>
        {returnedRows.map(({ item, product }) => {
          const imagePath = `${serverApi}/${product.productImages[0]}`;

          return (
            <Box key={item._id} className={"order-main-box"}>
              <Box className={"order-box-scroll"}>
                <Box className={"orders-name-price"}>
                  <img src={imagePath} className={"order-dish-img"} />
                  <p className={"title-dish"}>{product.productName}</p>
                  <Box className={"price-box"}>
                    <p>${item.itemPrice}</p>
                    <img src={"/icons/close.svg"} />
                    <p>{item.itemQuantity}</p>
                    <img src={"/icons/pause.svg"} />
                    <p style={{ marginLeft: "15px" }}>
                      $ ${item.itemQuantity * item.itemPrice}
                    </p>
                  </Box>
                </Box>
              </Box>

              {item.itemCancelReason ? (
                <Box className={"return-reason-note"}>
                  <span className={"return-reason-note-label"}>Return reason</span>
                  <span className={"return-reason-note-text"}>&ldquo;{item.itemCancelReason}&rdquo;</span>
                </Box>
              ) : null}
            </Box>
          );
        })}

        {returnedRows.length === 0 && (
          <Box
            display={"flex"}
            flexDirection={"row"}
            justifyContent={"center"}
          >
            <img
              src={"/icons/noimage-list.svg"}
              style={{ width: 300, height: 300 }}
            />
          </Box>
        )}
      </Stack>
    </TabPanel>
  );
}
