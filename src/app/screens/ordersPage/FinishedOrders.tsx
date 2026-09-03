import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders } from "./selector";


import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderItemUpdateInput } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import ReturnReasonModal from "./ReturnReasonModal";

/**REDUX SLICE & SELECTOR */

const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders }),
);

interface FinishedOrdersProps {
  setValue: (input: string) => void;
}

interface ReturnTarget {
  item: OrderItem;
  product: Product;
}

export default function FinishedOrders(props: FinishedOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { finishedOrders } = useSelector(finishedOrdersRetriever);
  const [returnTarget, setReturnTarget] = useState<ReturnTarget | null>(null);

  /** HANDLERS */

  const submitReturnHandler = async (reason: string) => {
    try {
      if (!returnTarget) return;
      if (!authMember) throw new Error(Messages.error2);

      const input: OrderItemUpdateInput = {
        orderItemId: returnTarget.item._id,
        itemCancelReason: reason,
      };

      const order = new OrderService();
      await order.returnOrderItem(input);
      setReturnTarget(null);
      setValue("4");
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"3"}>
      <Stack>
        {finishedOrders?.map((order: Order) => {
          return (
            <Box key={order._id} className={"order-main-box"}>
              <Box className={"order-box-scroll"}>
                {order?.orderItems?.map((item: OrderItem) => {
                  const product: Product = order.productData.filter(
                    (ele: Product) => item.productId === ele._id,
                  )[0];
                  const imagePath = `${serverApi}/${product.productImages[0]}`;
                  const isReturned = item.itemStatus === OrderStatus.CANCEL;

                  return (
                    <Box key={item._id} className={isReturned ? "orders-name-price returned" : "orders-name-price"}>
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
                      {isReturned ? (
                        <span className={"item-returned-badge"}>Returned</span>
                      ) : (
                        <button
                          type={"button"}
                          className={"item-return-btn"}
                          onClick={() => setReturnTarget({ item, product })}
                        >
                          Return
                        </button>
                      )}
                    </Box>
                  );
                })}
              </Box>

              <Box className={"total-price-box"}>
                <Box className={"box-total"}>
                  <p>Product price</p>
                  <p>${order.orderTotal - order.orderDelivery}</p>
                  <img src={"/icons/plus.svg"} style={{ marginLeft: "20px" }} />
                  <p>Delivery cost</p>
                  <p>${order.orderDelivery}</p>
                  <img
                    src={"/icons/pause.svg"}
                    style={{ marginLeft: "20px" }}
                  />
                  <p>Total</p>
                  <p>${order.orderTotal}</p>
                </Box>
              </Box>
            </Box>
          );
        })}

        {!finishedOrders ||
          (finishedOrders.length === 0 && (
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
          ))}
      </Stack>

      <ReturnReasonModal
        open={!!returnTarget}
        productName={returnTarget?.product.productName}
        onClose={() => setReturnTarget(null)}
        onSubmit={submitReturnHandler}
      />
    </TabPanel>
  );
}
