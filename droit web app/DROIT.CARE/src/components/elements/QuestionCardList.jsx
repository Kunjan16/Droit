/* eslint-disable react/prop-types */
// QuestionCardList.jsx
import { QuestionCard } from ".";

const QuestionCardList = ({ service }) => {
	return (
		<div className="relative h-80 p-4 md:hidden">
			<div className="absolute undercard inset-x-0 top-72 translate-y-1 w-64  mx-auto my-3 bg-[#151622] rounded-lg  p-4"></div>
			<div className="undercard absolute border-none h-12 inset-x-0 top-72 -translate-y-6 w-72  mx-auto my-4 bg-[#151728] rounded-lg shadow-xl text-white p-4"></div>
			<div className="absolute inset-x-0 ">
				<QuestionCard service={service} />
			</div>
		</div>
	);
};

export default QuestionCardList;
