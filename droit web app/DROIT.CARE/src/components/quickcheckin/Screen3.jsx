import { useState } from 'react';
import PropTypes from 'prop-types';

export default function Screen3({ onStart, updateFormData }) {
    const [months, setMonths] = useState('');
    const [expected_date_delivery, setexpected_date_delivery] = useState('');
    const [isMonthsValid, setIsMonthsValid] = useState(true);
    const [isexpected_date_deliveryValid, setIsexpected_date_deliveryValid] = useState(true);

    const handleMonthsChange = (event) => {
        const { value } = event.target;
        setMonths(value);
        setIsMonthsValid(value !== 'Input for months');
        updateFormData('months', value); // Update formData with months
    };

    const handleexpected_date_deliveryChange = (event) => {
        const { value } = event.target;
        setexpected_date_delivery(value);
        setIsexpected_date_deliveryValid(value !== '');
        updateFormData('expected_date_delivery', value); // Update formData with due date
    };

    const handleNext = () => {
        const isValid = months !== 'Input for months' && expected_date_delivery !== '';
        setIsMonthsValid(months !== 'Input for months');
        setIsexpected_date_deliveryValid(expected_date_delivery !== '');

        if (isValid) {
            onStart();
        }
    };

    return (
        <div className='pl-10 place-item-center'>
            <p className="w-[335px] text-zinc-100 text-xl font-semibold font-['Urbanist'] leading-snug text-start mt-[108px] mb-[32px]">
                How many months into the pregnancy are you, and what is the expected due date?
            </p>
            <select
                className={`w-[90%] h-[58px] bg-[#5f6375] mt-[18px] rounded-lg border-2 ${isMonthsValid ? 'border-white/opacity-40' : 'border-red-500'} backdrop-blur-sm text-sm font-light font-['Poppins'] leading-loose p-2`}
                value={months}
                onChange={handleMonthsChange}
            >
                <option value="Input for months">Input for months</option>
                {[...Array(9).keys()].map(i => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
            </select>
            {!isMonthsValid && <p className="text-red-500 text-xs">Months input is required</p>}
            <input
                type="date"
                className={`w-[90%] h-[58px] mt-[18px] bg-[#5f6375] rounded-lg border-2 ${isexpected_date_deliveryValid ? 'border-white/opacity-40' : 'border-red-500'} backdrop-blur-sm text-sm font-light font-['Poppins'] p-2`}
                value={expected_date_delivery}
                onChange={handleexpected_date_deliveryChange}
            />
            {!isexpected_date_deliveryValid && <p className="text-red-500 text-xs">Due date input is required</p>}
            <button
                className={`w-[90%] h-[49px] mt-[140%] mb-[20%] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl ${!(isMonthsValid && isexpected_date_deliveryValid) ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleNext}
                disabled={!isMonthsValid || !isexpected_date_deliveryValid}
            >
                Next
            </button>
        </div>
    );
}

Screen3.propTypes = {
    onStart: PropTypes.func.isRequired,
    updateFormData: PropTypes.func.isRequired,
};
