import { arrowleft } from "@/assets/images";
import { useState } from "react";

const QuestionCard = () => {
	const [selectedOption, setSelected] = useState("");
	const [questionIndex, setQuestionIndex] = useState(0);
	const questionList = [
		"Are you looking for specialized care?",
		"General Question 2",
		"General Question 3",
		"General Question 4",
		"General Question 5",
		"General Question 6",
	];

	const handleChange = (event) => {
		setSelected(event.target.value);
	};

	const handlePrevious = () => {
		if (questionIndex > 0) {
			setQuestionIndex(questionIndex - 1);
		}
	};

	const handleNext = () => {
		if (questionIndex < questionList.length - 1) {
			setQuestionIndex(questionIndex + 1);
		}
	};

	return (
		<div className="questionCard  max-w-xs mx-auto my-4 bg-custom-dark-blue  border-gray-300 rounded-3xl  text-white p-4 relative">
			<div className="absolute inset-0 rounded-lg "></div>
			<div className="relative z-10">
				<div className="h-[85px] flex justify-center items-center">
					<h6 className="text-center text-white text-2xl font-bold">{questionList[questionIndex]}</h6>
				</div>
				<div className="grid grid-cols-2 gap-2 p-4">
					<label
						className={`flex p-4 border rounded-full items-center cursor-pointer ${
							selectedOption === "yes" ? "border-custom-light-blue" : "border-gray-300"
						}`}
					>
						<input type="radio" value="yes" checked={selectedOption === "yes"} onChange={handleChange} className="hidden" />
						<span
							className={`w-6 h-6 mr-2 rounded-full border-2 flex justify-center items-center ${
								selectedOption === "yes" ? "border-custom-light-blue bg-custom-light-blue" : "border-gray-300 bg-transparent"
							}`}
						>
							<span className={`w-3 h-3 rounded-full ${selectedOption === "yes" ? "bg-white" : "bg-transparent"}`}></span>
						</span>
						Yes
					</label>
					<label
						className={`flex p-4 border rounded-full items-center cursor-pointer ${
							selectedOption === "no" ? "border-custom-light-blue" : "border-gray-300"
						}`}
					>
						<input type="radio" value="no" checked={selectedOption === "no"} onChange={handleChange} className="hidden" />
						<span
							className={`w-6 h-6 mr-2 rounded-full border-2 flex justify-center items-center ${
								selectedOption === "no" ? "border-custom-light-blue bg-custom-light-blue" : "border-gray-300 bg-transparent"
							}`}
						>
							<span className={`w-3 h-3 rounded-full ${selectedOption === "no" ? "bg-white" : "bg-transparent"}`}></span>
						</span>
						No
					</label>
				</div>
				<hr className="w-full mt-2 border-gray-400" />
				<div className="grid grid-cols-2 my-3 mx-2">
					<div className="text-xl my-2">
						<span className="text-custom-light-blue text-3xl font-bold">
							{questionIndex.toString().length === 1 ? `0${questionIndex + 1}` : questionIndex + 1}
						</span>
						/
						<span className="text-lg">
							{questionList.length.toString().length === 1 ? `0${questionList.length}` : questionList.length}
						</span>
					</div>
					<div className="flex items-center justify-center space-x-4">
						<button
							onClick={handlePrevious}
							className="w-10 h-10 flex items-center justify-center hover:bg-[#00bfff] transition-all duration-300 border rounded-full shadow-md"
						>
							<img src={arrowleft} alt="Arrow Back" className="w-5 h-5" />
						</button>
						<button
							onClick={handleNext}
							className="w-10 h-10 flex items-center justify-center border hover:bg-[#00bfff] transition-all duration-300  rounded-full shadow-md"
						>
							<img src={arrowleft} alt="Arrow Forward" className="w-5 h-5 rotate-180" />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default QuestionCard;
