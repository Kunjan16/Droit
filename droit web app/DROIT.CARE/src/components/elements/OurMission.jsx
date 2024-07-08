/* eslint-disable react/prop-types */
import { homeData } from "@/constants";
import { vector4 } from "@/assets/images";

const OurMission = () => {
	return (
		<section className="mt-6 flex flex-col items-center justify-center gap-8 relative py-8 px-8 purple-gradient">
			{homeData?.ourMissionData.map((data) => (
				<MissionCard data={data} key={data.title} />
			))}
			<img src={vector4} alt="vector icon svg" className="absolute -right-0 w-[43%] top-0" />
		</section>
	);
};

export default OurMission;

const MissionCard = ({ data }) => {
	return (
		<div className="flex items-center justify-center gap-2 flex-col w-full">
			<div className="flex items-center justify-start w-full gap-3">
				<img src={data?.icon} alt="plus image" className="w-12 h-12" />
				<h2 className="text-xl font-semibold text-white">{data?.title}</h2>
			</div>
			<p className="text-xs font-normal text-white">{data?.description}</p>
		</div>
	);
};
