
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import hero_banner from '../../assets/hero_banner.jpg';
import hero_banner2 from '../../assets/hero_banner2.jpg';
import hero_banner3 from '../../assets/hero_banner3.jpg';
import hero_banner4 from '../../assets/hero_banner4.jpg';
import hero_banner5 from '../../assets/hero_banner5.jpg';
import './Slideimg.css';


const SlideImg = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 1024, // Below 1024px
        settings: { slidesToShow: 1 }
      },
      {
        breakpoint: 768, // Below 768px
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <div className="carousel-container">
      <Slider {...settings}>
        <div><img src={hero_banner} alt="heroimg1" /></div>
        <div><img src={hero_banner2} alt="heroimg2" /></div>
        <div><img src={hero_banner3} alt="heroimg3" /></div>
        <div><img src={hero_banner4} alt="heroimg4" /></div>
        <div><img src={hero_banner5} alt="heroimg5" /></div>
      </Slider>
    </div>
  );
};

export default SlideImg;
