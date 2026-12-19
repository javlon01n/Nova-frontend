import React, { ReactNode, useState } from "react";
import Cookies from "universal-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";
import useBasket from "../hooks/useBasket";
import useLikes from "../hooks/useLikes";


const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const cookies = new Cookies();

    // accessToken endi httpOnly (JS o'qiy olmaydi), login holatini "memberAuth" cookie dan bilamiz
    if (!cookies.get("memberAuth")) {
        localStorage.removeItem("memberData");
    }

    const [authMember, setAuthMember] = useState<Member | null>(
        localStorage.getItem("memberData")
            ? JSON.parse(localStorage.getItem("memberData") as string)
            : null,
    );

    const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

    const basket = useBasket();
    const likes = useLikes(authMember?._id);

    return (
        <GlobalContext.Provider
            value={{
                authMember,
                setAuthMember,
                basket,
                likes,
                orderBuilder,
                setOrderBuilder,
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
};

export default ContextProvider;