import { useState } from "react";
import PropTypes from 'prop-types';

export default function Screen2({ onStart, updateFormData }) {
    const [selectedOption, setSelectedOption] = useState('');

    const handleOptionChange = (option) => {
        setSelectedOption(option);
        updateFormData('currentStatus', option);
    };

    const handleNext = () => {
        if (selectedOption) {
            onStart(selectedOption);
        }
    };

    return (
        <div>
            <div className="w-[335px] mt-[195px] ml-[5px] mr-[20px] text-zinc-100 text-xl font-semibold font-['Urbanist']">
                What is your current status?
            </div>
            <div className="flex flex-col gap-4 ml-[50px] mr-[20px] mt-[32px]">
                <div
                    className={`w-[345px] h-[58px] cursor-pointer bg-[#5f6375] rounded-lg border-2 backdrop-blur-sm ${selectedOption === 'Carrying the baby' ? 'border-green-500' : 'border-gray-300'}`}
                    onClick={() => handleOptionChange('Carrying the baby')}
                >
                    <p className="p-3 text-center text-white text-base font-medium font-['Poppins'] uppercase leading-loose">
                        Carrying the baby
                    </p>
                </div>
                <div
                    className={`w-[345px] h-[58px] cursor-pointer bg-[#5f6375] rounded-lg border-2 backdrop-blur-sm ${selectedOption === 'Delivered the baby' ? 'border-green-500' : 'border-gray-300'}`}
                    onClick={() => handleOptionChange('Delivered the baby')}
                >
                    <p className="p-3 text-center text-white text-base font-medium font-['Poppins'] uppercase leading-loose">
                        Delivered the baby
                    </p>
                </div>
            </div>
            <button
                className={`w-[335px] h-[49px] mt-[362px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl ${!selectedOption ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleNext}
                disabled={!selectedOption}
            >
                Next
            </button>
        </div>
    );
}

Screen2.propTypes = {
    onStart: PropTypes.func.isRequired,
    updateFormData: PropTypes.func.isRequired,
};
