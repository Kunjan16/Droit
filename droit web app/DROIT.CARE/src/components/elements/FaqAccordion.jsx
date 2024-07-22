/* eslint-disable react/prop-types */
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { Separator } from "@/components/ui/separator";

const FaqAccordion = ({ data }) => {
	const [expandedItem, setExpandedItem] = useState(null);

	const handleToggle = (item) => {
		setExpandedItem((prev) => (prev === item ? null : item));
	};

	return (
		<Accordion type="single" collapsible className="w-full mb-12">
			{data?.map((item, idx) => {
				const itemKey = `item-${idx + 1}`;
				const isExpanded = expandedItem === itemKey;
				return (
					<AccordionItem key={itemKey} value={itemKey} className="px-2">
						<AccordionTrigger
							className="text-xl font-semibold text-left text-balance hover:no-underline flex items-center justify-between"
							onClick={() => handleToggle(itemKey)}
						>
							<h4>{item?.title}</h4>
							<div className="p-3 border-[1px] rounded-full border-gradient icon-container">
								{isExpanded ? <FaMinus className="icon" /> : <FaPlus className="icon" />}
							</div>
						</AccordionTrigger>
						<AccordionContent className="text-sm font-medium text-left">{item?.content}</AccordionContent>
						<Separator className="my-4 w-full opacity-35 bg-[#1F2B5B] h-[1px] mx-auto" />
					</AccordionItem>
				);
			})}
		</Accordion>
	);
};

export default FaqAccordion;
