import React from "react";
import Accessories from "./Accessories";
import PopularDishes from "./PopularDishes";
import CollectionBanners from "./CollectionBanners";
import NewDishes from "./NewDishes";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events"
import InfoStrip from "./InfoStrip";
import { CartItem } from "../../../lib/types/search";
//@ts-ignore
import "../../../css/home.css"

interface HomePageProps {
    onAdd: (item: CartItem) => void
}

export default function HomePage(props: HomePageProps) {
    const { onAdd } = props;
    return <div className={"homepage"} >
        <Accessories />
        <PopularDishes onAdd={onAdd} />
        <NewDishes onAdd={onAdd} />
        <CollectionBanners />
        <ActiveUsers onAdd={onAdd} />
        <Events />
        <InfoStrip />
    </div>;
}
