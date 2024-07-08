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
		<section className="heroSection w-full flex items-start justify-start flex-col gap-y-3 px-5">
			<h2 className="font-bold text-[32px] leading-[36px]">{data?.heading ? data?.heading : ""}</h2>
			<p className="font-medium text-base text-[#636463] w-[90%]">{data?.description ? data?.description : ""}</p>
			{btnShow && (
				<Button onClick={actionToPerform} variant="secondary" className="rounded-full blue-gradient text-white px-8 py-5">
					{data?.btnText ? data?.btnText : ""}
				</Button>
			)}
			{children}
		</section>
	);
};

export default HealthServiceCallout;
