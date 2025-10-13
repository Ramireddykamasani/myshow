import { Box, Stack, Typography } from "@mui/material"
import { fontSize } from "../../uitils/fontSize"
import { fontFamilies } from "../../uitils/fontFamilies"
export interface Icards {
    name: string,
    movieType: string,
    image: string,
}
// 14,18,16
const Cards = (props: Icards) => {
    return (
        <Stack gap={'5px'} sx={{width:"210px"}}>
            <Box sx={{ height: "350px", width: "210px", borderRadius: "10px", overflow: "hidden" }}>
                <Box component={'img'} src={props.image} width={'100%'} height={"100%"} sx={{ objectFit: "fit" }} />
            </Box>
            <Typography sx={{fontSize:fontSize.xlarge,fontFamily:fontFamilies.robot,fontWeight:500,color:"#000000"}}>{props.name}</Typography>
            <Typography sx={{fontSize:fontSize.large,fontFamily:fontFamilies.robot,fontWeight:400,color:"#666666",wordBreak:"break-word",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{props.movieType}</Typography>
        </Stack>
    )
}
export default Cards