import { Box } from "@mui/material"
import { useParams } from "react-router-dom"

const MovieDetails = () => {
    const {name} = useParams();
    console.log(name)
    return(
        <Box>Welcome</Box>
    )
}
export default MovieDetails