import { QuestionCard } from ".";

const QuestionCardList = () => {
	return (
		<div className="relative h-80 p-4">
			<div className="absolute undercard inset-x-0 top-80 w-64  mx-auto my-3 bg-[#151622]   rounded-lg shadow-xl p-4"></div>
			<div className="undercard absolute border-none h-12 inset-x-0 top-72 w-72  mx-auto my-4 bg-[#151728]  rounded-lg shadow-xl text-white p-4"></div>
			<div className="absolute inset-x-0 inset-y-6 shadow-lg">
				<QuestionCard />
			</div>
		</div>
	);
};

export default QuestionCardList;
