
import { Box } from "@mui/material"
import { Outlet } from "react-router-dom"


const Layout = () => {
    return(
        <Box sx={{boxSizing:"border-box",width:"100%"}}>
 <Outlet/> 

        </Box>
    )
}
export default Layout