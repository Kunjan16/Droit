/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { aboutUs2, Homepage3 } from "@/assets/images";

const HowDroitWorksBanner = ({ image, page }) => {
	return (
		<div className="relative pt-6 mx-auto w-full flex items-center justify-center overflow-hidden max-w-md">
			<img src={page === "home" ? Homepage3 : page === "specialties" ? image : aboutUs2} alt="imag" className="w-full -mb-3" />
		</div>
	);
};

export default HowDroitWorksBanner;
