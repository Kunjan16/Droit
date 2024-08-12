/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { doctorData } from "@/assets/doctors";
import { arrowright, quotes, sthethoscope, union1, union2, union3, union4, vector4 } from "@/assets/images";
import { testinomails } from "@/assets/testinomials";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FaqAccordion } from "@/components/elements";

const DoctorDetails = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const testimonialsPerPage = 3;
	const totalPages = Math.ceil(testinomails.length / testimonialsPerPage);
	const sectionRef = useRef(null);

	const nextPage = () => {
		if (currentPage < totalPages) {
			setCurrentPage(currentPage + 1);
		}
	};

	const prevPage = () => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1);
		}
	};

	const getCurrentTestimonials = () => {
		const startIndex = (currentPage - 1) * testimonialsPerPage;
		const endIndex = startIndex + testimonialsPerPage;
		return testinomails.slice(startIndex, endIndex);
	};

	useEffect(() => {
		if (sectionRef.current) {
			sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	}, [currentPage]);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<main className="w-full">
			<div className="w-full flex flex-col items-center justify-start gap-1 lg:flex-row lg:items-start lg:pt-9 lg:px-8 lg:justify-between lg:gap-8">
				<section className="w-full mb-8 mt-4 px-5 max-w-md ">
					<div className="py-3 pl-4 pr-1 rounded-3xl bg-white flex items-center justify-start gap-4">
						<div className=" w-24 h-24 rounded-full overflow-hidden bg-center">
							<img src={doctorData?.imageUrl} alt={doctorData?.name} className="w-full" />
						</div>
						<div className="flex flex-col items-start justify-start gap-1">
							<h2 className="text-lg font-bold">{doctorData?.name}</h2>
							<h5 className="text-sm font-medium opacity-50">{doctorData?.position || ""}</h5>
							<p className="bg-[#5fd8ed64] px-3 py-[5px] text-sm rounded-2xl ">{doctorData?.yoe} years experience overall</p>
							<div className="flex mt-2 mb-1 gap-3 items-center justify-start">
								<img src={sthethoscope} alt="sthethoscope" />
								<p>
									No of surgeries - <span className="font-bold">{doctorData?.surgeriesCount}</span>
								</p>
							</div>
						</div>
					</div>
				</section>
				<div className="w-full max-w-3xl lg:max-w-full">
					<section className="px-5 lg:px-0">
						<h2 className="text-xl font-bold">About {doctorData?.name}</h2>
						<article className="text-sm  font-normal mt-3 mb-5">{doctorData?.about}</article>
					</section>
					<section className="px-5 lg:px-0">
						<h2 className="text-xl font-bold">Education and Training</h2>
						<article className="text-base font-normal mt-3 mb-5">{doctorData?.education}</article>
					</section>
				</div>
			</div>
			<h2 className="text-[32px] sm:text-center md:text-5xl sensation-bold font-bold px-5 mt-12 mb-6">Areas of Expertise</h2>
			<section className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-center px-5 mb-12 flex-wrap items-center justify-start gap-5">
				{doctorData?.experiences.map((data, idx) => (
					<DroitWorksCard data={data} idx={idx} key={data.title} />
				))}
			</section>
			<section className="mt-6 flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-8 relative py-12 px-8 purple-gradient">
				<div className="flex items-start my-1 justify-center gap-2 max-w-md flex-col w-full">
					<h2 className="text-2xl font-semibold text-white">Professional Affiliations</h2>
					<p className="text-sm font-normal leading-5 tracking-wider text-[#EAEAEA]">{doctorData?.professionalAffiliation}</p>
				</div>
				<div className="flex items-start my-1 justify-center gap-2 max-w-md flex-col w-full">
					<h2 className="text-2xl font-semibold text-white">Patient Philosophy</h2>
					<p className="text-sm font-normal leading-5 tracking-wider text-[#EAEAEA]">{doctorData?.patientPhilosphy}</p>
				</div>
				<img src={vector4} alt="vector icon svg" className="absolute -right-0 w-[43%] top-0" />
			</section>
			<section ref={sectionRef} className="w-full px-5">
				<h2 className="text-[32px] sensation-bold mb-1 mt-8 text-balance font-bold text-center">The Honest Review From Our Client</h2>
				<p className="text-base font-normal text-center text-balance w-11/12 mx-auto my-4">
					Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget{" "}
				</p>
			</section>
			<section className="w-full max-w-xl mx-auto mt-8 px-5">
				{getCurrentTestimonials().map((testimonial, index) => (
					<div key={index} className="bg-white shadow-lg p-6 relative rounded-xl mb-6">
						<img src={quotes} alt="vector quotes" className="absolute top-2 left-5" />
						<p className="text-base w-11/12 text-balance font-normal mt-4 mb-8">{testimonial.heading}</p>
						<div className="flex items-center gap-4">
							<img src={testimonial.img} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4" />
							<div>
								<h3 className="font-semibold text-xl text-[#1F2B5B]">{testimonial.name}</h3>
								<p className="text-base">{testimonial.location}</p>
							</div>
						</div>
					</div>
				))}
				<div className="flex justify-center mt-4">
					<div className="flex">
						{Array.from({ length: totalPages }, (_, i) => (
							<div key={i} className={`w-2 h-2 mx-1 rounded-full ${i + 1 === currentPage ? "bg-red-500" : "bg-gray-300"}`}></div>
						))}
					</div>
				</div>

				<div className="flex justify-between px-8 items-center gap-4 mt-4 mb-12 select-none">
					<div>
						<h2 className="text-2xl font-semibold text-[#5FD7ED]">
							{currentPage < 10 ? "0" + currentPage : currentPage} <span className="text-black font-medium">/ {totalPages}</span>
						</h2>
					</div>
					<div className="flex items-center justify-center gap-2">
						<button
							onClick={prevPage}
							disabled={currentPage === 1}
							className="p-4 border-2 border-slate-400 hover:border-black flex items-center justify-center hover:scale-105 duration-300 rounded-full transition-all cursor-pointer"
						>
							<img src={arrowright} alt="previous page" className="w-6 rotate-180" />
						</button>
						<button
							onClick={nextPage}
							disabled={currentPage === totalPages}
							className="p-4 border-2 border-slate-400 hover:border-black flex items-center justify-center hover:scale-105 duration-300 rounded-full transition-all cursor-pointer"
						>
							<img src={arrowright} alt="next page" className="w-6" />
						</button>
					</div>
				</div>
			</section>
			<section className="px-5 mt-20 w-full">
				<h2 className="text-[32px] sensation-bold font-bold text-balance text-center">Frequently Asked Questions (FAQ)</h2>
				<p className="text-base font-normal text-balance text-center my-5">
					Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget{" "}
				</p>
				<Separator className="my-4 w-full opacity-35 bg-[#1F2B5B] h-[1px] mx-auto" />
				<FaqAccordion data={doctorData?.faq} />
			</section>
		</main>
	);
};

export default DoctorDetails;

const DroitWorksCard = ({ data, idx }) => {
	const icons = [union1, union2, union3, union4];
	return (
		<Card className="w-full min-h-52 max-w-md">
			<CardHeader className="relative">
				<img src={icons[idx]} className="absolute w-24 right-0 top-0" alt="icon" />
				<CardTitle className="text-lg uppercase font-bold text-black mb-4">{data.title}</CardTitle>
				<CardDescription className="text-base w-10/12 font-normal tracking-wider">{data.description}</CardDescription>
			</CardHeader>
		</Card>
	);
};
