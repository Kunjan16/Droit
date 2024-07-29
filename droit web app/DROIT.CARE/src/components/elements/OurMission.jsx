/* eslint-disable react/prop-types */
import { homeData } from "@/constants";
import { vector4 } from "@/assets/images";

const OurMission = () => {
	return (
		<section className="mt-6 flex flex-col items-center justify-center gap-8 relative py-8 px-4 sm:px-8 purple-gradient">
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
		<div className="flex items-center justify-center gap-2 flex-col w-full sm:w-[80%] lg:w-[60%]">
			<div className="flex items-center justify-start w-full gap-3">
				<img src={data?.icon} alt="plus image" className="w-10 h-10 sm:w-12 sm:h-12" />
				<h2 className="text-lg sm:text-xl uppercase font-semibold text-white">{data?.title}</h2>
			</div>
			<p className="text-xs sm:text-sm font-normal text-white">{data?.description}</p>
		</div>
	);
};
