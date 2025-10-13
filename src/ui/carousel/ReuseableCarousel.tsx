import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { recommandedMovies } from "../../uitils/utils";
import type { Icards } from "../cards/Cards";
import Cards from "../cards/Cards";
import { Box, Button } from "@mui/material";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
interface ArrowProps {
  onClick?: () => void;
}

const MultipleItems: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  console.log(currentSlide)
  const arrowStyle = {
    base: {
      background: "#222222CC",
      border: "none",
      fontSize: "2rem",
      cursor: "pointer",
      position: "absolute" ,
      zIndex: 1,
      width:"40px",
      height:"40px",
      borderRadius:"100%",
      boxSizing:"border-box",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
       top: "40%",
  transform: "translate(-50%, -50%)",
  color:"#FFFF"
    },
    left: {
      left: "0px",
    },
    right: {
      right: "-10px",
    },
    disabled: {
      display: "none"
    },
  };

  const CustomPrevArrow: React.FC<ArrowProps> = ({ onClick }) => (
    <Box
      sx={{
        ...arrowStyle.base,
        ...arrowStyle.left,
        ...(currentSlide === 0 ? arrowStyle.disabled : {}),
      }}
      onClick={onClick}

    >
     <ChevronLeftIcon/>
    </Box>
  );

  const CustomNextArrow: React.FC<ArrowProps> = ({ onClick }) => (
    <Box
      sx={{
        ...arrowStyle.base,
        ...arrowStyle.right,
        ...(currentSlide === 3 ? arrowStyle.disabled : {}),
      }}
      onClick={onClick}
    >
      <ChevronRightIcon/>
    </Box>
  );

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    beforeChange: (_oldIndex: any, newIndex: any) => setCurrentSlide(newIndex),
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
  };

  return (
    <Box sx={{ marginTop: "40px",width:"80%" }}>
      <Slider {...settings}>
        {recommandedMovies.map((each : Icards , i :number) => (
        <Cards key={i}  image={each.image} movieType={each.movieType} name={each.name}/>
        ))}
      </Slider>
    </Box>
  );
};

export default MultipleItems;
