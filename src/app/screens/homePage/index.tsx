import React from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import CollectionBanners from "./CollectionBanners";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisements";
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
        <Statistics />
        <PopularDishes onAdd={onAdd} />
        <CollectionBanners />
        <NewDishes onAdd={onAdd} />
        <ActiveUsers onAdd={onAdd} />
        <Advertisement />
        <Events />
        <InfoStrip />
    </div>;
}
