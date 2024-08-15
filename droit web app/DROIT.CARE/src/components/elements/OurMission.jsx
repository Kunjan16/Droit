/* eslint-disable react/prop-types */
import { homeData } from "@/constants";
import { vector4 } from "@/assets/images";
import { Separator } from "@radix-ui/react-menubar";

const OurMission = () => {
	return (
		<section className="mt-6 flex flex-col items-center justify-center gap-8 relative py-8 px-4 sm:px-5 purple-gradient md:flex-row md:items-center md:justify-center md:gap-10 md:mt-0 overflow-hidden">
			{homeData?.ourMissionData.map((data) => (
				<MissionCard data={data} key={data.title} />
			))}
			<img src={vector4} alt="vector icon svg" className="absolute right-0 w-[30%] sm:w-[15%] top-0" />
		</section>
	);
};

export default OurMission;

const MissionCard = ({ data }) => {
	return (
		<div className="flex items-center justify-center gap-2 flex-col w-10/12 mx-auto lg:px-6 lg:py-8 md:w-2/4">
			<div className="flex items-center justify-start w-full gap-3">
				<img src={data?.icon} alt="plus image" className="w-[52px] h-[52px] sm:w-12 sm:h-12" />
				<h2 className="text-[20px] md:text-2xl uppercase font-semibold text-white">{data?.title}</h2>
			</div>
			<p className="text-xs md:text-sm text-balance font-normal text-white">{data?.description}</p>
		</div>
	);
};
