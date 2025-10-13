import { Outlet } from "react-router-dom"
import Alert from "../../ui/alerts/Alert";
import { useState } from "react";
import { Stack } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import Banner from "../../ui/carousel/Banner";
import MultipleItems from "../../ui/carousel/ReuseableCarousel";

const Home = () => {
    const { locationName } = useSelector((state: RootState) => state.location)
    console.log(typeof locationName, "locationName")
    const [open, setOpen] = useState<boolean>(true);
    const handleClose = () => {
        setOpen(false)
    }
    const handleOpen = () => {
        setOpen(true)
    }
    return (
        <Stack sx={{ boxSizing: "border-box", display: "flex", justifyContent: "start",height:"100vh",overflow:"scrollY",alignItems:"center"}}>
            <Outlet />
            {locationName == "" && <Alert handleClose={handleClose} open={open} handleOpen={handleOpen} />}
            <Banner />
            <MultipleItems />

        </Stack>
    )
}
export default Home