import { useState } from "react";
import ResidenceCity from "./ResidenceCity";
import { postUserDetails } from "../../services/userDetailsServices";
import { useLocation, useNavigate } from "react-router-dom";

export default function UserDetails() {
    const [city, setCity] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [gender, setGender] = useState('');
    const [cityError, setCityError] = useState('');
    const [dobError, setDobError] = useState('');
    const [genderError, setGenderError] = useState('');
    const location = useLocation();
    const { isGoogleLogin } = location.state || {};
    const { id } = location.state || {};
    const navigate = useNavigate();

    const handleCityChange = (value) => {
        setCity(value);
        setCityError('');
    };

    const handleDOBChange = (event) => {
        const dob = event.target.value;
        setDateOfBirth(dob);

        // Age validation
        const today = new Date();
        const dobDate = new Date(dob);
        var age = today.getFullYear() - dobDate.getFullYear();
        const monthDifference = today.getMonth() - dobDate.getMonth();
        const dayDifference = today.getDate() - dobDate.getDate();

        if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
            age--;
        }

        if (age < 18) {
            setDobError('You must be at least 18 years old.');
        } else {
            setDobError('');
        }
    };

    const handleGenderChange = (event) => {
        setGender(event.target.value);
        setGenderError('');
    };

    const handleSubmit = async () => {
        let valid = true;

        if (!city) {
            setCityError('City is required.');
            valid = false;
        }

        if (!dateOfBirth) {
            setDobError('Date of birth is required.');
            valid = false;
        }

        if (!gender) {
            setGenderError('Gender is required.');
            valid = false;
        }

        if (valid) {
            console.log('City:', city);
            console.log('DOB:', dateOfBirth);
            console.log('Gender:', gender);
            console.log(id);
            // Proceed with the form submission or API call here
            const items = {
                dob: dateOfBirth,
                cityOfResidence: city,
                gender: gender,
                userId: id,
            };
            const res = await postUserDetails(items);
            console.log(res);
            if (res['status']) {
                navigate('/login-success', { state: { isGoogleLogin: isGoogleLogin } });
            }
        }
    };

    return (
        <div className='relative max-w-md w-full wrapper mx-auto overflow-hidden bg-[#3D425B]'>
            <img src="src/assets/images/logo.png" alt="Logo" className='w-[125px] h-[30.09px] mt-[49px] mr-[21px] ml-[30px]' />
            <img src="src/assets/images/Vector.png" alt="Vector" className='absolute top-0 right-0' />
            <img src="src/assets/images/light-blue-circle.png" alt="Light Blue Circle" className='absolute bottom-0 left-0' />

            <div className='place-content-start'>
                <div className="text-left mt-[36.91px] ml-[20px]">
                    <p className="w-[272px] text-[#5fd7ed] text-[32px] font-bold font-['Sansation'] leading-9">
                        Tell us more about yourself
                    </p>
                    <p className="w-[287px] mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
                        Login to Droit to Book Your Appointment Today!
                    </p>
                </div>
                <div className="ml-[20px] mr-[20px] mt-[26px]">
                    <input
                        type="date"
                        name="DOB"
                        placeholder="DOB"
                        onChange={handleDOBChange}
                        className={`w-[95%] h-[58px] mt-[16px] p-2 text-white border ${dobError ? 'border-red-500' : 'border-white/40'} bg-[#5f6375] rounded-lg backdrop-blur-sm text-sm font-light font-['Poppins']`}
                    />
                    {dobError && (
                        <p className="text-red-500 text-sm font-light font-['Poppins'] leading-loose mt-1">
                            {dobError}
                        </p>
                    )}
                    <ResidenceCity onChange={handleCityChange} />
                    {cityError && (
                        <p className="text-red-500 text-sm font-light font-['Poppins'] leading-loose mt-1">
                            {cityError}
                        </p>
                    )}
                    <p className="text-[#fefefe] text-left ml-[20px] mt-[34px] text-sm font-bold font-['Poppins'] uppercase leading-loose">Gender</p>

                    <div className="flex space-x-5 ml-[20px] mt-[13px]">
                        <label className="flex items-center space-x-2">
                            <input type="radio" name="gender" value="male" onChange={handleGenderChange} className={`form-radio w-[22px] h-[22px] relative z-40 ${genderError ? 'border-red-500' : ''}`} />
                            <span className="text-[#fefefe] text-sm font-light font-['Poppins'] leading-loose">Male</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="radio" name="gender" value="female" onChange={handleGenderChange} className={`form-radio w-[22px] h-[22px] relative z-40 ${genderError ? 'border-red-500' : ''}`} />
                            <span className="text-[#fefefe] text-sm font-light font-['Poppins'] leading-loose">Female</span>
                        </label>
                    </div>
                    {genderError && (
                        <p className="text-red-500 text-sm font-light font-['Poppins'] leading-loose mt-1 ml-[20px]">
                            {genderError}
                        </p>
                    )}

                    <button
                        onClick={handleSubmit}
                        className="w-[335px] h-[49px] mt-[231px] mb-[89px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl relative z-40 text-white text-xl font-bold font-urbanist text-center pt-[10px]"
                    >
                        Done
                    </button>
                </div>
            </div>
            <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
        </div>
    );
}
