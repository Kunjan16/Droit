import { useState } from 'react';
import { requestPasswordLink } from '../../services/resetPasswordServices';


export default function RequestResetPassword() {
    const [formData, setFormData] = useState({
        email: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        validateField(name, value);
    };

    const validateField = (name, value) => {
        let newErrors = { ...errors };

        switch (name) {
            case 'email':
                if (!value) {
                    newErrors.email = 'Email is required';
                } else if (!isValidEmail(value)) {
                    newErrors.email = 'Invalid email format';
                } else {
                    newErrors.email = '';
                }
                break;
            default:
                break;
        }

        setErrors(newErrors);
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async () => {
        const validationErrors = {};

        Object.keys(formData).forEach((key) => {
            if (!formData[key]) {
                validationErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
            }
        });

        if (Object.keys(validationErrors).length === 0) {
            try {
                const items = {
                    email: formData.email,
                };

                console.log(items);
                const response = await requestPasswordLink(items);
                alert(`${response['msg']}`);
            } catch (error) {
                alert('An error occurred while creating the user. Please try again.');
            }
        } else {
            setErrors(validationErrors);
        }
    };

    return (
        <div className='relative max-w-md w-full wrapper mx-auto overflow-hidden bg-[#3D425B]'>
        <img src="src/assets/images/logo.png" alt="Logo" className='w-[125px] h-[30.09px] mt-[49px] mr-[21px] ml-[30px]' />
        <img src="src/assets/images/Vector.png" alt="Vector" className='absolute top-0 right-0' />
        <img src="src/assets/images/light-blue-circle.png" alt="Light Blue Circle" className='absolute bottom-0 left-0' />
    
        <div className='place-content-start'>
            <div className="text-left mt-[36.91px] ml-[20px]">
                <p className="text-cyan-300 text-[32px] font-bold font-sansation leading-9">
                    Forget Password?
                </p>
                <p className="w-[287px] mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
                Enter the email ID you used to log in. A password reset link will be sent to that email ID.
                </p>
            </div>
            <div className="ml-[20px] mr-[20px] mt-[29px]">
                <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className={`w-[95%] h-[58px] mt-[16px] p-2 text-white ${errors.email ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
                />
                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}

                <button
                    className="w-[335px] h-[49px] mt-[391px] mb-[46px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl relative z-40 text-white text-xl font-bold font-urbanist text-center pt-[10px]"
                    onClick={handleSubmit}
                >
                    Send Link
                </button>
            </div>
        </div>
        <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
        
        </div>
    );
}
