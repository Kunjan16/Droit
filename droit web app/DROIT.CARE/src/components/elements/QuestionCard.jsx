/* eslint-disable react/prop-types */
// QuestionCard.jsx
import { useEffect, useState } from "react";
import { arrowleft } from "@/assets/images";
import { maternityFAQs, dermatologyFAQs } from "@/constants";

const QuestionCard = ({ service }) => {
	const faqList = service === "maternity" ? maternityFAQs : dermatologyFAQs;
	const [questionIndex, setQuestionIndex] = useState(0);
	const [isFlipping, setIsFlipping] = useState(false);

	const handlePrevious = () => {
		if (questionIndex > 0) {
			setIsFlipping(true);
			setTimeout(() => {
				setQuestionIndex(questionIndex - 1);
				setIsFlipping(false);
			}, 300);
		}
	};

	const handleNext = () => {
		if (questionIndex < faqList.length - 1) {
			setIsFlipping(true);
			setTimeout(() => {
				setQuestionIndex(questionIndex + 1);
				setIsFlipping(false);
			}, 300);
		}
	};

	useEffect(() => {
		setQuestionIndex(0);
	}, [service]);

	return (
		<div className="relative h-72 w-80 mx-auto">
			<div className={`questionCard w-full h-full bg-[#1E2235] rounded-3xl shadow-lg ${isFlipping ? "flip" : ""}`}>
				<div className="card-inner p-6 flex flex-col justify-between h-full">
					<div>
						<h2 className="text-white sensation-bold text-2xl font-bold mb-4">{faqList[questionIndex].question}</h2>
						<p className="text-white text-lg">{faqList[questionIndex].answer}</p>
					</div>
					<div>
						<hr className="border-gray-600 my-4" />
						<div className="flex justify-between items-center">
							<div className="text-xl">
								<span className="text-[#00BFFF] text-[32px] sensation-bold font-bold">
									{(questionIndex + 1).toString().padStart(2, "0")}
								</span>
								<span className="text-white">/{faqList.length.toString().padStart(2, "0")}</span>
							</div>
							<div className="flex space-x-4">
								<button
									onClick={handlePrevious}
									className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full hover:bg-[#00BFFF] transition-colors"
								>
									<img src={arrowleft} alt="Previous" className="w-5 h-5" />
								</button>
								<button
									onClick={handleNext}
									className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full hover:bg-[#00BFFF] transition-colors"
								>
									<img src={arrowleft} alt="Next" className="w-5 h-5 rotate-180" />
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default QuestionCard;
