import { Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import { ProductCollection } from "../../../lib/enums/product.enum";

export default function CollectionBanners() {
    const history = useHistory();

    return (
        <div className={"collection-banners-frame"}>
            <Container>
                <Stack className={"hero-split"}>
                    <div className={"hero-panel men"}>
                        <div className={"ink-decor"}>
                            <span className={"blot b1"} />
                            <span className={"blot b2"} />
                            <span className={"dot d1"} />
                            <span className={"dot d2"} />
                            <span className={"dot d3"} />
                        </div>
                        <div className={"hero-text"}>
                            <span className={"eyebrow-lbl"}>For Him</span>
                            <h2>Men's Collection</h2>
                            <p>Sharp fits for everyday confidence — new arrivals weekly.</p>
                            <button onClick={() => history.push(`/products?collection=${ProductCollection.MAN}`)}>Shop Now</button>
                        </div>
                        <div className={"hero-photo"} style={{ backgroundImage: "url(/img/fon1.png)" }} />
                    </div>
                    <div className={"hero-panel women"}>
                        <div className={"ink-decor"}>
                            <span className={"blot b1"} />
                            <span className={"blot b2"} />
                            <span className={"dot d1"} />
                            <span className={"dot d2"} />
                            <span className={"dot d3"} />
                        </div>
                        <div className={"hero-text"}>
                            <span className={"eyebrow-lbl"}>For Her</span>
                            <h2>Women's Collection</h2>
                            <p>Elevated silhouettes and soft textures for every occasion.</p>
                            <button onClick={() => history.push(`/products?collection=${ProductCollection.WOMAN}`)}>Shop Now</button>
                        </div>
                        <div className={"hero-photo2"} style={{ backgroundImage: "url(/img/fon2.png)" }} />
                    </div>
                </Stack>
            </Container>
        </div>
    );
}
