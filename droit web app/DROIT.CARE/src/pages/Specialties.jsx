/* eslint-disable react/prop-types */
import { doc8, specialtiesimg2, vector9 } from "@/assets/images";
import { ServiceCorousel, ServiceFinder } from "@/components/elements";
import Scroller from "@/components/elements/Scrolller";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SpecialtiesData } from "@/constants";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Specialties = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
		document.title = "Droit | Specialties";
	}, []);
	return (
		<main className="w-full">
			<Scroller SpecialtiesData={SpecialtiesData} />
			<ServiceCorousel data={SpecialtiesData.corouselData} />
			<section className="mt-12 px-5">
				<h2 className="text-[32px] sensation-bold font-bold text-center md:text-5xl">Our Specialities</h2>
				<p className="text-sm font-normal text-center my-6 max-w-xl mx-auto md:text-base">
					Discover Droit Care&apos;s specialized healthcare tailored to your needs. We offer effective, result-oriented care through online
					consultations and skilled nursing at home or our empanelled clinics. Enjoy a safe, new approach to healthcare, eliminating
					traditional visits.
				</p>
				{/* <Separator className="my-6 w-[100%]  bg-[#000000] opacity-30  h-[1.7px]  mx-auto" /> */}
			</section>
			<section className="w-full flex items-center justify-center gap-4 flex-col px-5">
				{SpecialtiesData?.serviceOptionsData?.map((data, idx) => (
					<Service key={new Date()} data={data} idx={idx} />
				))}
			</section>
			<section className="w-full pt-6 pb-28 px-8 md:block hidden">
				<div className="w-full  rounded-[33px] flex items-center justify-between gap-10 px-16 pt-3 bg-gradient-to-tr from-[#5FD7ED] to-[#2369A9]">
					<div className="flex flex-col items-start justify-center gap-4 pl-12 py-12 w-3/5">
						<h2 className="text-5xl font-bold sensation-bold max-w-md">Personalized Nursing at Home</h2>
						<p className="font-medium text-xl max-w-[500px]">Experience professional, personalized nursing care right at your home</p>
						<button className="rounded-full sensation-bold text-base font-bold py-2 px-5 border-[1.5px] border-[#1F2B5B] text-[#1F2B5B]">
							Know More
						</button>
					</div>
					<div className="relative w-2/5 self-end">
						<img src={vector9} alt="circle" className="absolute w-full top-0 right-0" />
						<img src={doc8} alt="doctor" className="w-full self-end relative z-40" />
					</div>
				</div>
			</section>
			<ServiceFinder />
		</main>
	);
};

export default Specialties;

const Service = ({ data }) => {
	return (
		<div className="w-full py-4">
			<div className="w-full flex items-start justify-center flex-col gap-6 md:flex-row md:items-center md:justify-between md:px-8">
				<div className="flex flex-col items-start w-full justify-start gap-3 max-w-md md:items-start md:justify-center">
					<h2 className="text-2xl sensation-bold font-bold">{data?.title || ""}</h2>
					<p className="text-sm w-[95%] font-normal mb-4">{data?.description || ""}</p>
					<div className="flex items-center w-[95%] flex-wrap max-w-sm gap-2">
						<Button
							onClick={() => {
								window.open("https://wa.me/+919880891675?text=Hii", "_blank");
							}}
							className="blue-gradient service-button"
							variant="secondary"
						>
							Book Now
						</Button>
						<Link to={data?.btnUrl || "/specialties"}>
							<Button
								className="serviceb-button bg-transparent border-blue-300 border-2 text-black hover:bg-transparent"
								variant="primary"
							>
								Know More
							</Button>
						</Link>
					</div>
				</div>
				<div className={`w-full py-6 relative md:w-[582px]`}>
					<img src={data?.img || specialtiesimg2} alt="dermatology" className="w-full object-cover" />
				</div>
			</div>
			<Separator className="my-0 w-[100%]  bg-[#000000] opacity-30  h-[1.7px]  mx-auto" />
		</div>
	);
};
