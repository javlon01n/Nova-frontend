import { Box, Container, Stack } from "@mui/material";

interface WeekItem {
    name: string;
    price: string;
    tag: string;
    image: string;
}

const weekItems: WeekItem[] = [
    { name: "Graphic Tee", price: "18.20", tag: "-10%", image: "/img/af04480718ce79560a3963f37d2189f6211ee661_1024_1024.jpeg" },
    { name: "Kids Puffer Jacket", price: "34.90", tag: "-8%", image: "/img/7177e28c22dbf4b59de3a6227d19c8204d9feb4a_original.jpeg" },
    { name: "Leather Belt", price: "22.60", tag: "-12%", image: "/img/045708ED-2F7D-4844-B397-2810014F2173.webp" },
    { name: "Knit Beanie", price: "12.80", tag: "-5%", image: "/img/553946279.jpeg" },
];

export default function Events() {
    return (
        <div className={"events-frame"}>
            <Container>
                <Stack className={"events-main"}>
                    <Box className={"events-text"}>
                        <span className={"eyebrow-lbl"}>New</span>
                        <span className={"category-title"}>Added This Week</span>
                    </Box>
                    <Stack className={"mini-row"}>
                        {weekItems.map((item) => (
                            <div key={item.name} className={"mini-card"}>
                                <div className={"thumb"} style={{ backgroundImage: `url(${item.image})` }}>
                                    <span className={"r"}>{item.tag}</span>
                                </div>
                                <div className={"txt"}>
                                    <b>{item.name}</b>
                                    <span>${item.price}</span>
                                </div>
                            </div>
                        ))}
                    </Stack>
                </Stack>
            </Container>
        </div>
    );
}
