/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { doc4, vector2, vector3, women1, women2, polygon2 } from "@/assets/images";

const HowDroitWorksBanner = ({ images }) => {
	return (
		<div className="relative pt-6 mx-auto w-full flex items-center justify-center overflow-hidden max-w-md">
			<div className="p-[4px] rounded-full bg-white absolute top-28 left-2 z-30">
				<img src={images?.img1} alt="woman 1" className="h-24 w-24" />
			</div>
			<div className="p-[4px] rounded-full bg-white absolute bottom-20 right-4 z-30">
				<img src={images?.img2} alt="woman 2" className="h-24 w-24" />
			</div>
			<img src={images?.img3} alt="polygon shape" className="absolute top-6  z-10" />
			<img src={images?.img4} alt="doctor" className="relative z-20" />
			<img src={images?.img5} alt="vector 2" className="absolute  -bottom-20 left-0 right-0 w-[95%] z-20" />
			<img src={images?.img6} alt="star vector 1" className="absolute bottom-8 left-20 w-4 z-30" />
			<img src={images?.img6} alt="star vector 2" className="absolute bottom-6 left-16 w-2 z-30" />
		</div>
	);
};

export default HowDroitWorksBanner;
