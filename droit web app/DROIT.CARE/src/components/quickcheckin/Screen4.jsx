import { useState } from 'react';
import PropTypes from 'prop-types';

export default function Screen4({ onStart, updateFormData }) {
    const [consulting_doctor, setconsulting_doctor] = useState('');
    const [hospital_name, sethospital_name] = useState('');
    const [isconsulting_doctorValid, setIsconsulting_doctorValid] = useState(true);
    const [ishospital_nameValid, setIshospital_nameValid] = useState(true);

    const handleconsulting_doctorChange = (event) => {
        const { value } = event.target;
        setconsulting_doctor(value);
        setIsconsulting_doctorValid(value.trim() !== '');
        updateFormData('consulting_doctor', value); // Update formData with doctor name
    };

    const handlehospital_nameChange = (event) => {
        const { value } = event.target;
        sethospital_name(value);
        setIshospital_nameValid(value.trim() !== '');
        updateFormData('hospital_name', value); // Update formData with hospital name
    };

    const handleNext = () => {
        const isValid = consulting_doctor.trim() !== '' && hospital_name.trim() !== '';
        setIsconsulting_doctorValid(consulting_doctor.trim() !== '');
        setIshospital_nameValid(hospital_name.trim() !== '');

        if (isValid) {
            onStart();
        }
    };

    return (
        <div>
            <p className="w-[335px] text-zinc-100 text-xl font-semibold font-['Urbanist'] leading-snug text-start mt-[108px] ml-[20px] mb-[32px]">
                Please provide the details of your current consulting doctor
            </p>
            <input
                type='text'
                placeholder='Consulting doctor name'
                className={`w-[400px] h-[58px] bg-[#5f6375] mt-[18px] mx-[20px] rounded-lg border-2 ${isconsulting_doctorValid ? 'border-white/opacity-40' : 'border-red-500'} backdrop-blur-sm text-sm font-light font-['Poppins'] leading-loose p-2`}
                value={consulting_doctor}
                onChange={handleconsulting_doctorChange}
            />
            {!isconsulting_doctorValid && <p className="text-red-500 text-xs ml-[20px]">Doctor name is required</p>}
            <input
                type="text"
                placeholder="Hospital Name"
                className={`w-[400px] h-[58px] mt-[18px] bg-[#5f6375] rounded-lg border-2 ${ishospital_nameValid ? 'border-white/opacity-40' : 'border-red-500'} backdrop-blur-sm text-sm font-light font-['Poppins'] p-2`}
                value={hospital_name}
                onChange={handlehospital_nameChange}
            />
            {!ishospital_nameValid && <p className="text-red-500 text-xs ml-[20px]">Hospital name is required</p>}
            <button
                className={`w-[335px] h-[49px] mt-[341.42px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl ${!(isconsulting_doctorValid && ishospital_nameValid) ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleNext}
                disabled={!isconsulting_doctorValid || !ishospital_nameValid}
            >
                Next
            </button>
        </div>
    );
}

Screen4.propTypes = {
    onStart: PropTypes.func.isRequired,
    updateFormData: PropTypes.func.isRequired,
};
