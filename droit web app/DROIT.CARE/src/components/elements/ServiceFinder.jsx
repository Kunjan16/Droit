/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { OurPartnersCorousel, QuestionCardList } from ".";
import { Button } from "../ui/button";
import { doc5, ellipse3, ellipse4, star2, vector4 } from "@/assets/images";
import { useState } from "react";

const ServiceFinder = ({ currentPage = "home", isFAQsHOWN = true, partnerShown = false }) => {
	const [page, setPage] = useState("maternity");

	const handleButtonClick = (value) => {
		setPage(value);
	};

	return (
		<section className="px-5 purple-gradient relative py-12 w-full">
			{isFAQsHOWN && (
				<>
					<img src={vector4} alt="vector 5" className="absolute top-0 left-0 rotate-180" />
					<img src={vector4} alt="vector 5" className="absolute bottom-0 right-0" />
					<h2 className="text-center sensation-bold text-balance text-[32px] font-bold text-white">Find the Right Service for You</h2>
					<p className="text-balance w-11/12 mx-auto text-sm font-normal text-center text-white my-4">
						Discover Your Ideal Healthcare Service with Our Recommendation Tool.
					</p>
					{currentPage !== "maternity" && currentPage !== "dermatology" && (
						<div className="flex relative z-40 items-center justify-center gap-6 mx-auto w-full text-white">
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
					<h2 className="my-4 px-5 text-[32px] font-bold text-white text-center">Our Partners</h2>
					<p className="text-base text-white mb-6 px-5 text-center text-balance font-normal">
						We are proud to collaborate with a network of partners, including hospitals, research institutions, and community
						organizations.
					</p>
					<OurPartnersCorousel />
				</section>
			)}
			<div className={isFAQsHOWN ? "mt-20 h-96 py-6 relative" : "mt-0 relative h-96 py-6"}>
				<h2 className="text-balance mb-8 text-4xl font-bold text-white">Ready to Start your Journey?</h2>
				<p className="text-sm font-normal text-[#C6C6C6] text-balance tracking-wider w-9/12">
					Book your first consultation today and discover the convenience of expert care at home.
				</p>
				<Link to="/contact">
					<Button
						onClick={() => {
							window.open("https://wa.me/+919880891675?text=Hii", "_blank");
						}}
						className="blue-gradient relative z-40 px-12 mt-8 text-lg font-bold rounded-full py-6"
					>
						Book Now
					</Button>
				</Link>
				<img src={star2} alt="star" className="absolute bottom-5 left-20" />
				<img src={star2} alt="star" className="absolute top-20 right-20" />
				<img src={ellipse3} alt="star" className="absolute -bottom-100 right-0" />
				<img src={ellipse4} alt="star" className="absolute -bottom-64 z-20 right-0" />
				<img src={doc5} className="absolute -right-10 top-14" alt="doctor" />
			</div>
		</section>
	);
};

export default ServiceFinder;
