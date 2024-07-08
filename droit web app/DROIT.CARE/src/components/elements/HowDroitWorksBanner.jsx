import { doc4, vector2, vector3, women1, women2, polygon2 } from "@/assets/images";

const HowDroitWorksBanner = () => {
	return (
		<div className="relative pt-6 w-full flex items-center justify-center overflow-hidden">
			<div className="p-[4px] rounded-full bg-white absolute top-28 left-2 z-30">
				<img src={women1} alt="woman 1" className="h-24 w-24" />
			</div>
			<div className="p-[4px] rounded-full bg-white absolute bottom-20 right-4 z-30">
				<img src={women2} alt="woman 2" className="h-24 w-24" />
			</div>
			<img src={polygon2} alt="polygon shape" className="absolute top-6  z-10" />
			<img src={doc4} alt="doctor" className="relative z-20" />
			<img src={vector2} alt="vector 2" className="absolute  -bottom-20 left-0 right-0 w-[95%] z-20" />
			<img src={vector3} alt="star vector 1" className="absolute bottom-8 left-20 w-4 z-30" />
			<img src={vector3} alt="star vector 2" className="absolute bottom-6 left-16 w-2 z-30" />
		</div>
	);
};

export default HowDroitWorksBanner;
