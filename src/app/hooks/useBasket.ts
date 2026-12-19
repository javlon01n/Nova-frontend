import { useEffect, useState } from "react";
import { CartItem } from "../../lib/types/search";
import ProductService from "../services/ProductService";

const sameLine = (a: CartItem, b: CartItem) =>
    a._id === b._id && a.size === b.size && a.color === b.color;

const useBasket = () => {
    const cartJson: string | null = localStorage.getItem("cartData");
    const currentCart = cartJson ? JSON.parse(cartJson) : []
    const [cartItems, setCartItems] = useState<CartItem[]>(currentCart)

    // items already in the basket (loaded from localStorage) may have been
    // added before their product's price/stock last changed — re-sync once
    // against the live catalog so Total and stock checks are never stale
    useEffect(() => {
        if (currentCart.length === 0) return;
        let cancelled = false;
        const service = new ProductService();
        const productIds: string[] = Array.from(new Set(currentCart.map((item: CartItem) => item._id)));

        Promise.all(
            productIds.map((id) => service.getProduct(id).catch(() => null))
        ).then((freshProducts) => {
            if (cancelled) return;
            const byId = new Map(
                freshProducts
                    .filter((p): p is NonNullable<typeof p> => !!p)
                    .map((p) => [p._id, p])
            );

            const refreshed: CartItem[] = currentCart.map((item: CartItem) => {
                const fresh = byId.get(item._id);
                if (!fresh) return item;
                const variant = fresh.productVariants?.find(
                    (v) => v.size === item.size && v.color === item.color
                );
                return {
                    ...item,
                    price: fresh.productPrice,
                    colorHex: variant ? variant.colorHex : item.colorHex,
                    maxStock: variant ? variant.stock : 0,
                };
            });

            if (JSON.stringify(refreshed) !== JSON.stringify(currentCart)) {
                setCartItems(refreshed);
                localStorage.setItem("cartData", JSON.stringify(refreshed));
            }
        });

        return () => { cancelled = true; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    //** HANDLERS */

    const onAdd = (input: CartItem) => {
        const exist: any = cartItems.find((item: CartItem) => sameLine(item, input));

        if (exist) {
            if (exist.quantity >= exist.maxStock) return;

            const cartUpdate = cartItems.map((item: CartItem) => {
                return sameLine(item, input) ? { ...exist, quantity: exist.quantity + 1 } : item
            });

            setCartItems(cartUpdate)
            localStorage.setItem("cartData", JSON.stringify(cartUpdate));

        } else {
            const cartUpdate = [...cartItems, { ...input }];   // agar osha product savatchada bolmasa qoshmoqchi bolgan osha productni savatga qoshib yangi array beradi
            setCartItems(cartUpdate);

            localStorage.setItem("cartData", JSON.stringify(cartUpdate));
        }
    }

    const onRemove = (input: CartItem) => {
        const exist: any = cartItems.find((item: CartItem) => sameLine(item, input));
        if (!exist) return;

        if (exist.quantity === 1) {
            const cartUpdate = cartItems.filter((item: CartItem) => !sameLine(item, input))

            setCartItems(cartUpdate)
            localStorage.setItem("cartData", JSON.stringify(cartUpdate));
        } else {
            const cartUpdate = cartItems.map((item: CartItem) => {
                return sameLine(item, input) ? { ...exist, quantity: exist.quantity - 1 } : item
            });
            setCartItems(cartUpdate)
            localStorage.setItem("cartData", JSON.stringify(cartUpdate));
        }
    }


    const onDelete = (input: CartItem) => {
        const cartUpdate = cartItems.filter((item: CartItem) => !sameLine(item, input))

        setCartItems(cartUpdate)
        localStorage.setItem("cartData", JSON.stringify(cartUpdate));
    }



    const onDeleteAll = () => {
        setCartItems([]);
        localStorage.removeItem("cartData")
    }


    return {
        cartItems,
        onAdd,
        onRemove,
        onDelete,
        onDeleteAll
    }
}

export default useBasket;
