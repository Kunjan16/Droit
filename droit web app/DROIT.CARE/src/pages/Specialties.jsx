/* eslint-disable react/prop-types */
import { dp11, dp12, specialtiesimg2 } from "@/assets/images";
import { GalleryCorousel, ServiceFinder } from "@/components/elements";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SpecialtiesData } from "@/constants";
import { Link } from "react-router-dom";

const Specialties = () => {
	return (
		<main className="w-full">
			<GalleryCorousel data={SpecialtiesData.corouselData} />
			<section className="mt-12 px-5">
				<h2 className="text-3xl font-bold text-center">Our Specialties</h2>
				<p className="text-sm px-6 font-normal text-balance text-center my-6">
					Discover Droit Care&apos;s specialized healthcare services tailored to your unique needs. Our approach combines expert online
					consultations with skilled in-home nursing care, bringing quality healthcare directly to you
				</p>
				<Separator className="my-6 w-[100%]  bg-[#000000] opacity-30  h-[1.7px]  mx-auto" />
			</section>
			<section className="w-full flex items-center justify-center gap-4 flex-col px-5">
				{SpecialtiesData?.serviceOptionsData?.map((data, idx) => (
					<Service key={new Date()} data={data} idx={idx} />
				))}
			</section>
			<ServiceFinder />
		</main>
	);
};

export default Specialties;

const Service = ({ data, idx = 0 }) => {
	return (
		<div className="w-full py-4 flex items-start justify-center flex-col gap-6">
			<h2 className="text-2xl font-bold">{data?.title || ""}</h2>
			<p className="text-base font-normal">{data?.description || ""}</p>
			<Link to={data?.btnUrl || "/specialties"}>
				<Button className="blue-gradient py-8 px-12 text-base font-bold rounded-full text-white" variant="secondary">
					Know More
				</Button>
			</Link>
			<div className={`w-full py-6 relative`}>
				<img
					src={data?.dpimg[0] || dp11}
					alt="dp img 1"
					className={`${idx == 1 ? "w-24" : "w-36"} absolute left-5 ${idx == 1 ? "bottom-5" : "top-0"}`}
				/>
				<img src={data?.img || specialtiesimg2} alt="dermatology" className="w-full object-cover" />
				<img
					src={data?.dpimg[1] || dp12}
					alt="dp img 1"
					className={`${idx == 1 ? "w-36" : "w-24"} absolute right-5 ${idx == 1 ? "top-0" : "bottom-5"}`}
				/>
			</div>
			<Separator className="my-0 w-[100%]  bg-[#000000] opacity-30  h-[1.7px]  mx-auto" />
		</div>
	);
};
