/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { OurPartnersCorousel, QuestionCardList } from ".";
import { Button } from "../ui/button";
import { doc5 } from "@/assets/images";
import { circularellipse, ellipse3, ellipse4, star2, vector4, vector9 } from "@/assets/webp";
import { useState } from "react";
import { Separator } from "@radix-ui/react-menubar";

const ServiceFinder = ({ currentPage = "home", isFAQsHOWN = true, partnerShown = false, type = "normal" }) => {
	const [page, setPage] = useState("maternity");

	const handleButtonClick = (value) => {
		setPage(value);
	};

	return (
		<section className={`px-5 purple-gradient ${type === "about" ? "md:mt-0 " : "md:mt-12"} relative pt-12  md:py-1  md:px-0 w-full`}>
			{type === "about" && <Separator className="my-0  w-[87%] mb-5 md:mb-52  bg-[#54C4E1] opacity-30  h-[1.7px]  mx-auto " />}
			{isFAQsHOWN && (
				<>
					<img src={vector4} alt="vector 5" className="absolute select-none top-0 left-0 rotate-180 md:hidden" />
					<img src={vector4} alt="vector 5" className="absolute select-none bottom-0 right-0 md:hidden" />
					<h2 className="text-center sensation-bold text-balance text-[32px] sensation-bold font-bold text-white md:hidden">
						Find the Right Service for You
					</h2>
					<p className="text-balance w-11/12 mx-auto text-sm font-normal text-center text-white my-4 md:hidden">
						Discover Your Ideal Healthcare Service with Our Recommendation Tool.
					</p>
					{currentPage !== "maternity" && currentPage !== "dermatology" && (
						<div className="flex relative z-40 items-center justify-center gap-6 mx-auto w-full text-white md:hidden">
							<button
								className={`${
									page === "maternity" ? "bg-gradient" : "bg-transparent"
								} sensation-bold text-base font-bold px-4 py-2 rounded-xl`}
								onClick={() => handleButtonClick("maternity")}
							>
								Maternity
							</button>
							<button
								className={`${
									page === "dermatology" ? "bg-gradient" : "bg-transparent"
								} sensation-bold text-base font-bold px-4 py-2 rounded-xl`}
								onClick={() => handleButtonClick("dermatology")}
							>
								Dermatology
							</button>
						</div>
					)}
					<QuestionCardList service={page} selectedService={page} />
				</>
			)}
			{partnerShown && (
				<section className="w-full pb-12 relative">
					<h2 className="my-4 px-5 text-[32px] sensation-bold font-bold text-white text-center">Our Partners</h2>
					<p className="text-base text-white mb-6 px-5 text-center text-balance font-normal">
						We are proud to collaborate with a network of partners, including hospitals, research institutions, and community
						organizations.
					</p>
					<OurPartnersCorousel />
				</section>
			)}
			<div
				className={
					isFAQsHOWN
						? "mt-20 h-96 py-6 relative md:h-fit md:py-9 md:mt-20 md:px-16 md:mb-0"
						: "md:h-fit md:py-9 md:mt-20 md:px-4 md:mb-0 mt-0 relative h-96 py-6"
				}
			>
				<h2 className="text-balance mb-8 text-4xl font-bold text-white w-3/4 md:-translate-y-16 md:w-[60%] md:mb-5 md:text-5xl lg:text-6xl">
					Ready to Start your Journey?
				</h2>
				<p className="text-sm font-normal text-[#C6C6C6] text-balance md:-translate-y-16 tracking-wider w-9/12 md:w-3/5 md:text-xl">
					Book your first consultation today and discover the convenience of expert care at home.
				</p>
				<Link to="/contact" className="">
					<Button
						onClick={() => {
							window.open("https://wa.me/+919880891675?text=Hii", "_blank");
						}}
						className="blue-gradient relative z-40 md:-translate-y-16 px-12 mt-8 text-lg font-bold rounded-full py-6"
					>
						Book Now
					</Button>
				</Link>
				<img src={star2} alt="star" className="absolute pointer-events-none  bottom-5 left-20 md:top-16 md:w-5  md:left-[63%] " />
				<img src={star2} alt="star" className="absolute pointer-events-none  bottom-5 left-20 md:top-16 md:w-5  md:left-[63%] " />
				<img
					src={star2}
					alt="star"
					className="absolute pointer-events-none  bottom-5 left-20 hidden md:block md:top-72 md:w-3  md:left-[43%] "
				/>
				<img
					src={circularellipse}
					alt="circle"
					className="absolute pointer-events-none  bottom-5 left-20 hidden md:block md:-top-[40%] md:w-[45%]  md:left-[40%] "
				/>
				<img
					src={vector9}
					alt="circle"
					className="absolute pointer-events-none  bottom-5 left-20 hidden md:block md:-top-[22%] md:w-[33%]  md:left-[65%] "
				/>
				<img src={star2} alt="star" className="absolute pointer-events-none top-20 right-20" />
				<img src={ellipse3} alt="star" className="absolute pointer-events-none   -bottom-100 right-0" />
				<img src={ellipse4} alt="star" className="absolute pointer-events-none  -bottom-64 z-20 right-0" />
				<img
					src={doc5}
					className="absolute  pointer-events-none  -right-10 md:right-0 lg:right-10 w-2/3 -bottom-1 md:w-[564px]"
					alt="doctor"
				/>
			</div>
		</section>
	);
};

export default ServiceFinder;
