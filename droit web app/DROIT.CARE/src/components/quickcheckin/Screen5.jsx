import { useState } from "react";
import PropTypes from "prop-types";

export default function Screen5({ onNext, updateFormData }) {
    const [medicalHistory, setMedicalHistory] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const options = [
        "Option 1",
        "Option 2",
        "Option 3",
        "Option 4",
        "Option 5",
    ];

    const handleOptionChange = (option) => {
        let updatedOptions = [...medicalHistory];

        if (medicalHistory.includes(option)) {
            updatedOptions = medicalHistory.filter((item) => item !== option);
        } else {
            updatedOptions = [...medicalHistory, option];
        }

        // Clear input if Option 5 is deselected
        if (option === "Option 5" && !updatedOptions.includes("Option 5")) {
            setInputValue("");
        }

        setMedicalHistory(updatedOptions);
    };

    const handleTextareaChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleNext = () => {
        let updatedOptions = medicalHistory.filter((item) => item !== "Option 5");

        // Add input value if Option 5 is selected
        if (medicalHistory.includes("Option 5")) {
            updatedOptions = [...updatedOptions, inputValue.trim()];
        }

        updateFormData("medical_history", updatedOptions);
        onNext();
    };

    return (
        <div>
            <div className="w-[336.50px] text-zinc-100 text-xl font-semibold font-['Urbanist'] leading-snug text-left mt-[108px] mx-[20px]">
                Do you have any known medical conditions?
            </div>
            <div className="flex flex-col gap-4 ml-[50px] mr-[20px] mt-[32px]">
                {options.map((option, index) => (
                    <div
                        key={index}
                        className={`w-[345px] h-[58px] cursor-pointer bg-grey/opacity-40 rounded-lg border-2 backdrop-blur-sm ${
                            medicalHistory.includes(option)
                                ? "border-green-500"
                                : "border-gray-300"
                        }`}
                        onClick={() => handleOptionChange(option)}
                    >
                        <p className="p-3 text-center text-white text-base font-medium font-['Poppins'] uppercase leading-loose">
                            {option}
                        </p>
                    </div>
                ))}
                {medicalHistory.includes("Option 5") && (
                    <textarea
                        rows={4}
                        value={inputValue}
                        onChange={handleTextareaChange}
                        className="w-[335px] h-[147px] bg-[#5f6375] rounded-lg border border-white/opacity-40 text-justify backdrop-blur-sm p-2"
                        placeholder="Specify"
                    />
                )}
            </div>
            <button
                className="w-[335px] h-[49px] mt-[362px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl"
                onClick={handleNext}
            >
                Next
            </button>
        </div>
    );
}

Screen5.propTypes = {
    onNext: PropTypes.func.isRequired,
    updateFormData: PropTypes.func.isRequired,
};
