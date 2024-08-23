/* eslint-disable react/prop-types */
import "../../styles/HeroSection.css";
import { Button } from "../ui/button";

import { useNavigate } from "react-router-dom";

const HealthServiceCallout = ({ data, children, btnShow = true, orientation = "lr" }) => {
	const navigate = useNavigate();

	const actionToPerform = () => {
		navigate(`${data?.btnAction ? data?.btnAction : "/"}`);
	};

	return (
		<section
			className={`heroSection w-full flex items-start justify-start flex-col gap-3 px-5 ${
				orientation === "lr" ? "md:flex-row md:items-center md:gap-10" : ""
			}`}
		>
			<div className="w-full flex flex-col items-start justify-start gap-4 lg:gap-6 lg:pl-6 lg:pr-4">
				<h2 className="font-bold text-[32px] sensation-bold leading-10 relative z-30 w-full lg:text-4xl lg:w-8/12 sensation-bold">
					{data?.heading ? data?.heading : ""}
				</h2>
				<p className="font-medium text-base text-[#636463] w-[90%] lg:w-[70%] lg:text-lg">{data?.description ? data?.description : ""}</p>
				{btnShow && (
					<Button onClick={actionToPerform} variant="secondary" className="blue-button blue-gradient">
						{data?.btnText ? data?.btnText : ""}
					</Button>
				)}
			</div>
			{children}
		</section>
	);
};

export default HealthServiceCallout;
