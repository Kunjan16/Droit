import { useState } from 'react';
import PropTypes from 'prop-types';

export default function Screen6({ onStart, updateFormData, handleSubmit }) {
    const [additional_comments, setadditional_comments] = useState('');

    const handleadditional_commentsChange = (event) => {
        const value = event.target.value;
        setadditional_comments(value);
        updateFormData("additional_comments", value.trim() !== '' ? value : null);
    };

    const handleFinish = () => {
        handleSubmit();
        onStart();
    };

    return (
        <div>
            <p className="w-[335px] text-zinc-100 text-xl font-semibold font-['Urbanist'] leading-snug text-start mt-[108px] ml-[20px] mb-[32px]">
                Do you have any additional additional_comments or notes for the nurse team or consulting doctor?
            </p>
            <textarea
                rows={10}
                value={additional_comments}
                onChange={handleadditional_commentsChange}
                placeholder="Add additional_comments"
                className="w-[400px] mt-[18px] bg-zinc-300 rounded-lg border border-white/opacity-40 backdrop-blur-sm text-sm font-light font-['Poppins'] p-2"
            />
            <button
                className={`w-[335px] h-[49px] mt-[341.42px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl`}
                onClick={handleFinish}
            >
                Finish
            </button>
        </div>
    );
}

Screen6.propTypes = {
    onStart: PropTypes.func.isRequired,
    updateFormData: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired
};
