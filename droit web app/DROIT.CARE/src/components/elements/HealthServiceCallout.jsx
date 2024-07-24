/* eslint-disable react/prop-types */
import "../../styles/HeroSection.css";
import { Button } from "../ui/button";

import { useNavigate } from "react-router-dom";

const HealthServiceCallout = ({ data, children, btnShow = true }) => {
	const navigate = useNavigate();

	const actionToPerform = () => {
		navigate(`${data?.btnAction ? data?.btnAction : "/"}`);
	};

	return (
		<section className="heroSection w-full flex items-start justify-start flex-col md:flex-row gap-3 px-5 lg:px-12">
			<div className="w-full flex flex-col items-start justify-start md:justify-center gap-4 py-12  ">
				<h2 className="font-bold md:text-4xl text-[32px] lg:w-4/5 leading-10 w-full">{data?.heading ? data?.heading : ""}</h2>
				<p className="font-medium text-base text-[#636463] w-[90%]">{data?.description ? data?.description : ""}</p>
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
