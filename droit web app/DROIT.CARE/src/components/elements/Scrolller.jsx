/* eslint-disable react/prop-types */
import { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SpecialtiesData } from "@/constants";
import { Link } from "react-router-dom";

function Scroller() {
	const sliderRef = useRef(null);
	const [isPaused, setIsPaused] = useState(false);

	const settings = {
		dots: false,
		infinite: true,
		speed: 700,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 3000,
		cssEase: "linear",
		draggable: true,
		swipeToSlide: true,
		pauseOnHover: false,
	};

	useEffect(() => {
		const slider = sliderRef.current;
		let scrollInterval;

		const startAutoScroll = () => {
			scrollInterval = setInterval(() => {
				if (!isPaused && slider && slider.slickNext) {
					slider.slickNext();
				}
			}, 3000);
		};

		const stopAutoScroll = () => {
			clearInterval(scrollInterval);
		};

		const handleMouseEnter = () => {
			setIsPaused(true);
			stopAutoScroll();
		};

		const handleMouseLeave = () => {
			setIsPaused(false);
			startAutoScroll();
		};

		if (slider && slider.innerSlider && slider.innerSlider.list) {
			slider.innerSlider.list.addEventListener("mouseenter", handleMouseEnter);
			slider.innerSlider.list.addEventListener("mouseleave", handleMouseLeave);

			startAutoScroll();

			return () => {
				stopAutoScroll();
				if (slider && slider.innerSlider && slider.innerSlider.list) {
					slider.innerSlider.list.removeEventListener("mouseenter", handleMouseEnter);
					slider.innerSlider.list.removeEventListener("mouseleave", handleMouseLeave);
				}
			};
		}
	}, [isPaused]);

	const cardsData = [SpecialtiesData?.services["dermatology"], SpecialtiesData?.services["maternity"]];

	return (
		<section className="w-full py-4 md:hidden px-2 overflow-hidden">
			<Slider ref={sliderRef} {...settings}>
				{cardsData.map((card, index) => (
					<Link key={index} to={card?.topHeader?.link}>
						<div className="w-12/12 relative">
							<h4 className="absolute px-6 sensation-bold text-balance top-7 left-1 text-white text-[57.32px] font-bold">
								{card?.topHeader?.heading}
							</h4>
							{card?.topHeader?.spara}
							<img className="w-full" src={card?.topHeader?.img} alt={`${card?.topHeader?.heading} banner`} />
						</div>
					</Link>
				))}
			</Slider>
		</section>
	);
}

export default Scroller;
