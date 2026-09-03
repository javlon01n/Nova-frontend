import { Box, Container, Stack } from "@mui/material";
import React from "react";
import Divider from "../../components/divider";
export default function Statistics() {
    return (
        <div className="static-frame">
            <Container>
                <Stack className="info">
                    <Stack className="static-box">
                        <Box className="static-num">50k+</Box>
                        <Box className="static-text">Happy Customers</Box>
                    </Stack>

                    <Divider height="64" width="2" bg="rgba(255,255,255,.3)" />
                    <Stack className="static-box">
                        <Box className="static-num">8</Box>
                        <Box className="static-text">Years Experience</Box>
                    </Stack>

                    <Divider height="64" width="2" bg="rgba(255,255,255,.3)" />
                    <Stack className="static-box">
                        <Box className="static-num">500+</Box>
                        <Box className="static-text">New Styles</Box>
                    </Stack>
                    <Divider height="64" width="2" bg="rgba(255,255,255,.3)" />
                    <Stack className="static-box">
                        <Box className="static-num">4.9</Box>
                        <Box className="static-text">Average Rating</Box>
                    </Stack>
                </Stack>
            </Container>
        </div>
    )
}