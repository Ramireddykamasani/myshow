import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import movie1 from '../../assets/homebanner/movie1.avif';
import movie2 from '../../assets/homebanner/movie2.avif';
import movie3 from '../../assets/homebanner/movie3.avif';
import movie4 from '../../assets/homebanner/movie4.jpg';

import { Box } from "@mui/material";

const bannerImages: string[] = [movie1, movie2, movie3, movie4];

const BannerCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    centerMode: true,
    centerPadding: "10%",
    initialSlide: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    appendDots: (dots: React.ReactNode) => (
      <Box
        sx={{
          position: "absolute",
          bottom: 20,
          width: "100%",
          zIndex: 999,
        }}
      >
        <ul
          style={{
            display: "flex",
            justifyContent: "center",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {dots}
        </ul>
      </Box>
    ),
  };

  return (
    <Box
      sx={{
        minHeight:"300px",
        width: "100%",
        backgroundColor: "#EBEBEB",
        boxSizing: "border-box",
        overflow:"hidden",
      }}
    >
      <Slider {...settings}>
        {bannerImages.map((image, index) => (
          <Box
            key={index}
            sx={{
             padding:"10px 10px", 
              boxSizing: "border-box",
              margin:"0px 10px",
            }}
          >
            <Box
              sx={{
                height: { xs: "180px", sm: "250px", md: "280px" },
                width: "100%",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={image}
                alt={`Banner ${index + 1}`}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default BannerCarousel;
