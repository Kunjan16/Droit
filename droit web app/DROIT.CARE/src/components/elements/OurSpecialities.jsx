/* eslint-disable react/prop-types */
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { arrowup, polygon3, polygon2, ellipse1 } from "@/assets/images";
import { useState } from "react";
import { Button } from "../ui/button";
import { homeData } from "@/constants";
import { Link } from "react-router-dom";

function OurSpecialities() {
	const [openItem, setOpenItem] = useState(null);

	const handleToggle = (item) => {
		setOpenItem(openItem === item ? null : item);
	};

	return (
		<Accordion type="single" collapsible className="w-full px-5">
			{homeData.ourSpecialityData.map((data, index) => (
				<Specialities key={index} data={data} isOpen={openItem === index} onToggle={() => handleToggle(index)} />
			))}
		</Accordion>
	);
}

export default OurSpecialities;

const Specialities = ({ data, isOpen, onToggle }) => {
	return (
		<AccordionItem value={data?.title}>
			<AccordionTrigger className="flex flex-col items-start gap-3 hover:no-underline w-full" onClick={onToggle}>
				<h2 className="text-xl uppercase font-bold flex items-center justify-between w-full text-left">
					{data?.title || ""}
					<div className="p-1 flex items-center bg-transparent justify-center border-2 border-gradient">
						<img
							src={arrowup}
							alt="arrow to open accordion"
							className={`w-7 h-7 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
						/>
					</div>
				</h2>
				<p className="text-left text-sm font-normal w-5/6">{data?.description}</p>
			</AccordionTrigger>
			<AccordionContent className={`transition-all duration-500 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
				<Link to={data?.url}>
					<Button
						className={`mt-4 transition-opacity duration-1000 rounded-3xl px-9 text-base font-bold py-6 blue-gradient ${
							isOpen ? "opacity-100" : "opacity-0"
						}`}
					>
						Know More
					</Button>
				</Link>
				<div className="w-full relative mt-8">
					<img src={polygon3} className="absolute -top-24 right-28 h-12 w-12" alt="polygon shape" />
					<img src={polygon2} className="absolute h-28 w-28 -top-16 -right-4" alt="polygon shape" />
					<img src={ellipse1} className="absolute -top-20 right-20 z-0" alt="ellipse shape" style={{ zIndex: 0 }} />
					<img src={data?.img} alt={data.title} className="w-full relative z-10" />
				</div>
			</AccordionContent>
		</AccordionItem>
	);
};
