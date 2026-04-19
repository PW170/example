import React from 'react'
import Slider from "react-slick";
import { arr } from "../assets/imageExport"


const Carousel = () => {
    var settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 3000,
        adaptiveHeight: true,
        cssEase: "ease-in-out",
        arrows: false,
        dots: true,
    };
    return (
        <div className='max-w-[92%] mx-auto mt-4 rounded-2xl overflow-hidden shadow-sm'>
            <Slider {...settings}>
                {arr.map((image, i) => (
                    <div key={i}>
                        <img src={image} alt={`ShoeVista Collection ${i + 1}`} className='w-full object-cover' />
                    </div>
                ))}
            </Slider>
        </div>
    )
}

export default Carousel
