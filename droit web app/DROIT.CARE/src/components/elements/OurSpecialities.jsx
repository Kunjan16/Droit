/* eslint-disable react/prop-types */
import { polygon3, polygon2, ellipse1, arrowUpRight } from "@/assets/images";
import { homeData } from "@/constants";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

function OurSpecialities() {
	return (
		<div className="w-full px-5 md:px-12">
			{homeData.ourSpecialityData.map((data, index) => (
				<Specialities key={index} idx={index} data={data} />
			))}
		</div>
	);
}

export default OurSpecialities;

const Specialities = ({ data, idx }) => {
	return (
		<div className="mb-8 md:px-8">
			<div className="flex relative flex-col items-start gap-4 w-full md:px-12">
				<div className="w-full md:flex md:items-start md:justify-between md:gap-2">
					<div className="w-fit mr-12 mb-3">
						<h2 className="text-xl  uppercase sensation-bold font-bold text-left">{data?.title || ""}</h2>
					</div>
					<div className="w-full">
						<p className="text-left text-[13px] font-normal">{data?.description}</p>
					</div>
					<div className="w-32 md:ml-6 flex items-center justify-between">
						<div className="absolute top-0 right-0 ml-auto p-1 flex items-center bg-transparent justify-center border-2 border-gradient md:static">
							<img
								src={arrowUpRight}
								alt="arrow icon"
								className="w-7 h-7 transform transition-transform duration-300 md:w-10 md:h-10"
							/>
						</div>
					</div>
				</div>
				<div>
					<Link to={data?.url}>
						<Button className="blue-button transition-opacity duration-1000 blue-gradient">Know More</Button>
					</Link>
				</div>
			</div>
			<div className="transition-all duration-500 opacity-100 mt-4">
				<div className="w-full relative mt-8">
					<img src={polygon3} className="absolute -top-24 right-28 h-12 w-12" alt="polygon shape" />
					<img src={polygon2} className="absolute h-28 w-28 -top-16 -right-4" alt="polygon shape" />
					<img src={ellipse1} className="absolute -top-20 right-20 z-0" alt="ellipse shape" style={{ zIndex: 0 }} />
					<img src={data?.img} alt={data.title} className="w-full md:px-8 md:w-full mx-auto  relative z-10" />
				</div>
			</div>
			<Separator className={`my-4 w-full   bg-[#00000063]  h-[1px] ${idx == 1 ? "hidden" : ""}  mx-auto`} />
		</div>
	);
};
