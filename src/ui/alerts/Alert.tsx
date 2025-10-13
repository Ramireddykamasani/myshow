import { Box, Button, colors, Stack, Typography } from "@mui/material"
import Dialog from '@mui/material/Dialog';
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationSearchingIcon from '@mui/icons-material/LocationSearching';
import { area, type PopularCities } from "../../uitils/utils";
import { useState } from "react";
import { fontColors } from "../../uitils/fontClors";
import { fontSize } from "../../uitils/fontSize";
import { fontFamilies } from "../../uitils/fontFamilies";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { selectLocation } from "../../redux/slice/locationSlice";

interface IAlert {
    open: boolean,
    handleClose: () => void,
    handleOpen: () => void
}
const GEO_API_KEY = '518e4d5346c94715b4f5638ee8453f7e'; 

interface Coordinates {
  latitude: number;
  longitude: number;
}
const styles = {
    otherCityName: {
        color: fontColors.AreaName, fontSize: fontSize.small, Opacity: ".3", cursor: "pointer",
        fontWeight: 400, "&:hover": {
            color: "black",
            Padding: "2px 4px",
            letterspacing: "1px",
            fontFamily: fontFamilies.alert
        }


    },
    popularName: {
        fontSize: fontSize.medium, color: fontColors.AreaName, fontFamily: fontFamilies.alert
    },
    detect: { fontSize: fontSize.medium, color: fontColors.AreaLocation, fontFamily: fontFamilies.alert },
    popularCitiesCon: { display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "10px" },
    main: { width: "100%", gap: "15px" },
    locationCon: { display: "flex", gap: "4px", justifyContent: "start", alignItems: "center", color: "red", boxSizing: "border-box", cursor: "pointer" },
    container: {
        fontFamily: fontFamilies.alert,
        '& .MuiDialog-container': {
            backgroundColor: 'rgba(229, 234, 225, 0.28)',
            alignItems: 'flex-start',
            paddingTop: '25px',
            width: "100"
        },
        '& .MuiPaper-root': {
            width: '63%',
            maxWidth: 'none', // Disable default MUI max-width
            borderRadius: '10px',
            padding: "25px 15px",
            boxSizing: "border-box"
        },

    },
    textFeild: {

        '& .MuiOutlinedInput-root': {
            padding: "0px",
            '& .MuiOutlinedInput-input': {
                padding: '10px 16px', // ✅ custom padding
            },
            '& fieldset': {
                borderColor: '#999',
                borderWidth: "1px"   // default border color
            },
            '&:hover fieldset': {
                borderColor: 'none !important',
                borderWidth: "1px"    // hover border color
            },
            '&.Mui-focused fieldset': {
                borderColor: '#999',
                borderWidth: "1px"      // focused border color
            },
        },

    },
    iconContainer: {
        width: "80px",
        height: "80px",
    },
    iconImage: {
        width: "100%",
        height: "100%",
        padding: "0px",
        objectfit: "cover"
    },
    viewAll: {
        color: fontColors.AreaLocation,
        fontSize: fontSize.medium,
        textTransform: "none",
        "hover": {
            color: "red"
        }
    },
    eachPopularCon: { display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", alignItems: "center" },
    otherCities: { display: "grid", gridTemplateColumns: "3fr 3fr 3fr", justifyContent: "space-between", alignItems: "center", width: "100%" }
}

const Alert = (props: IAlert) => {
    const { locationName } = useSelector((state: RootState) => state.location)
    const dispatch = useDispatch<AppDispatch>();
    console.log(locationName, "locationName");
    const [viewAll, setViewAll] = useState<boolean>(false);
     const [city, setCity] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const getLocation = async () => {
  if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position: GeolocationPosition) => {
        const coords: Coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        try {
         const response = await fetch(
            `https://api.opencagedata.com/geocode/v1/json?q=${coords.latitude}+${coords.longitude}&key=${GEO_API_KEY}`
          );

           if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();
          const components = data.results[0]?.components;

          const cityName: string =
            components.city ||
            components.town ||
            components.village ||
            components.state ||
            'Unknown location';
          setCity(cityName);
              dispatch(selectLocation(cityName));
        } catch (err) {
          console.error(err);
          setError('Failed to fetch city name.');
        } finally {
          setLoading(false);
        }
      },
      (error: GeolocationPositionError) => {
        setError(`Geolocation error: ${error.message}`);
        setLoading(false);
      }
    );
  }
    const handleViewAll = () => {
        setViewAll(true)
    }
    const handleViewless = () => {
        setViewAll(false)
    }
    const handleCity = (name: string) => {
        dispatch(selectLocation(name));
        props.handleClose()
    }
    console.log(city,"city")
    return (
        <Dialog open={props.open} sx={styles.container}>
            <Stack sx={styles.main}>
                <TextField placeholder="Search for your city" sx={styles.textFeild} InputProps={{
                    startAdornment: (
                        <InputAdornment position="end">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }} />
                <Box sx={styles.locationCon}>
                    <LocationSearchingIcon sx={{ fontSize: "13px", marginLeft: "2px" }} />
                    <Typography sx={styles.detect} onClick = {getLocation}>Detect my location</Typography>
                </Box>
                <Box sx={styles.popularCitiesCon}>
                    <Typography>Popular Cities</Typography>
                    <Box sx={styles.eachPopularCon} >
                        {
                            area.popularCities.map((each: PopularCities) => (
                                <Stack justifyContent={"center"} alignItems={"center"} gap={"2px"} onClick={() => handleCity(each.name)} sx={{cursor:"pointer"}}>
                                    <Box sx={styles.iconContainer}>
                                        <Box component={'img'} src={each.icon} sx={styles.iconImage} />
                                    </Box>
                                    <Typography sx={styles.popularName}>{each.name}</Typography>
                                </Stack>

                            ))
                        }
                    </Box>
                </Box>
                {
                    viewAll &&
                    <Box sx={styles.otherCities}>
                        {area.otherCities.map((each: string) => (
                            <Typography sx={styles.otherCityName}>
                                {each} </Typography>
                        ))
                        }
                    </Box>
                }
                <Button onClick={!viewAll ? handleViewAll : handleViewless} sx={styles.viewAll}>{viewAll ? "Hide All Cities" : "View All Cities"}</Button>


            </Stack>
        </Dialog>
    )
}
export default Alert