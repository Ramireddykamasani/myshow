import { Box, Button, Stack, Typography } from "@mui/material"
import { moviesData } from "../uitils/data."
import { fontSize } from "../uitils/fontSize"
import { fontFamilies } from "../uitils/fontFamilies"
import StarIcon from '@mui/icons-material/Star';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
const Movie = () => {
    return (
        <Box sx={{ width: "100%" }}>
            <Box sx={{ width: "100%", height: "70vh" }}>
                <Box
                    sx={{
                        height: '100%',
                        backgroundImage: `linear-gradient(90deg, rgb(26, 26, 26) 24.97%, rgb(26, 26, 26) 38.3%, rgba(26, 26, 26, 0.04) 97.47%, rgb(26, 26, 26) 100%), url(${moviesData.kantara.banner})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        width: "100%",
                        display: "flex", justifyContent: "center", alignItems: "center",
                        boxSizing: "border-box",
                    }}
                >
                    <Box sx={{ width: "80%", display: "flex", alignItems: "center", height: "100%", gap: "30px" }}>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Box sx={{ width: "260px", height: "410px", borderRadius: "10px", overflow: "hidden" }}>
                                <Box sx={{ width: "100%", height: "100%", objectFit: "fill", borderRadius: "10px" }} component={'img'} src={moviesData.kantara.image} />
                            </Box>
                        </Box>
                        <Stack gap={"10px"} sx={{ fontSize: fontSize.large, fontFamily: fontFamilies.robot, justifyContent: "center", alignItems: "flex-start" }}>
                            <Typography sx={{ color: "#FFF", fontSize: "36px", textTransform: "capitalize" }}>{moviesData.kantara.title}:{moviesData.kantara.subTitle}</Typography>
                            <Box sx={{ color: "#FFF", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px", borderRadius: "5px", width: "95%", background: "#333333", marginBottom: "10px" }}>
                                <Stack direction={'row'} sx={{ display: "flex", justifyContent: 'center', alignItems: "center", gap: "10px" }}><StarIcon sx={{ color: "rgb(248, 68, 100)" }} />
                                    <Box sx={{ color: "#FFF", display: "flex", justifyContent: "center", alignItems: 'center', gap: "10px" }}><Box component="span" sx={{ fontSize: fontSize.xlarge }}>{(moviesData.kantara.rating)}/10</Box>
                                        ({moviesData.kantara.votes}+k votes) </Box>
                                    <ArrowForwardIosIcon sx={{ fontSize: "16px" }} /></Stack>
                                <Button sx={{ textTransform: "none", background: "#FFF", borderRadius: "5px", color: "#000", padding: "5px 10px", fontFamily: fontFamilies.robot, fontSize: fontSize.large }}>Rate now</Button>
                            </Box>
                            <Box sx={{ display: "flex", gap: "5px", color: "#000", background: "#FFF", padding: "5px", borderRadius: "2px", fontSize: fontSize.large, fontFamily: fontFamilies.robot, cursor: "pointer" }}>
                                {moviesData.kantara.varients.map((each: string, index: number) => <Box component={'span'} sx={{
                                    borderBottom: "2px solid transparent", "&:hover": {
                                        borderBottom: "2px solid #000"
                                    }
                                }}>{each.toUpperCase()}   {index !== moviesData.kantara.varients.length - 1 && ','}</Box>)}
                            </Box>
                            <Box sx={{ display: "flex", gap: "5px", color: "#000", background: "#FFF", padding: "5px", borderRadius: "2px", fontSize: fontSize.large, fontFamily: fontFamilies.robot, cursor: "pointer", textTransform: "capitalize" }}>
                                {moviesData.kantara.languages.map((each: string, index: number) => <Box component={'span'} sx={{
                                    borderBottom: "2px solid transparent", "&:hover": {
                                        borderBottom: "2px solid #000",
                                        textTransform: "capitalize"
                                    }
                                }}>{each}   {index !== moviesData.kantara.languages.length - 1 && ','}</Box>)}
                            </Box>
                            <Box color={"#FFF"}>{moviesData.kantara.duration} {moviesData.kantara.type.map((each: string, index: number) => <Box component={'span'} sx={{ padding: "0px 1px", textTransform: "capitalize" }}>{each}{index !== moviesData.kantara.type.length - 1 && ","}</Box>)},<Box component={'span'}>{moviesData.kantara.releaseDate}</Box></Box>
                            <Button sx={{ color: "#FFF", background: "rgb(248, 68, 100)", borderRadius: "5px", textTransform: "none", width: "45%", fontSize: fontSize.large, padding: "9px 0px", margin: "30px 0px" }}>Book tickets</Button>
                        </Stack>
                    </Box>
                </Box>
            </Box>


        </Box>

    )
}
export default Movie