import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { changePassword } from '../../services/resetPasswordServices';

export default function ChangePasswordScreen() {
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [hasStartedTypingPassword, setHasStartedTypingPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordConditions, setPasswordConditions] = useState({
        length: false,
        uppercase: false,
        specialChar: false,
        number: false,
    });

    const navigate = useNavigate();
    const location = useLocation();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        validateField(name, value);
        if (name === 'password') {
            validatePasswordConditions(value);
        }
        setHasStartedTypingPassword(true);
    };

    const validateField = (name, value) => {
        let newErrors = { ...errors };

        switch (name) {
            case 'password':
                if (!value) {
                    newErrors.password = 'Password is required';
                }  else {
                    newErrors.password = '';
                }
                break;
            case 'confirmPassword':
                if (!value) {
                    newErrors.confirmPassword = 'Confirm Password is required';
                } else if (value !== formData.password) {
                    newErrors.confirmPassword = 'Passwords do not match';
                } else {
                    newErrors.confirmPassword = '';
                }
                break;
            default:
                break;
        }

        setErrors(newErrors);
    };

    const isValidPassword = (password) => {
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    };

    const validatePasswordConditions = (password) => {
        const length = password.length >= 8;
        const uppercase = /[A-Z]/.test(password);
        const specialChar = /[@$!%*?&]/.test(password);
        const number = /\d/.test(password);

        setPasswordConditions({
            length,
            uppercase,
            specialChar,
            number,
        });
    };

    const handleSubmit = async () => {
        const validationErrors = {};

        Object.keys(formData).forEach((key) => {
            if (!formData[key]) {
                validationErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
            }
        });

        if (formData.password && !isValidPassword(formData.password)) {
            validationErrors.password = 'Password must be at least 8 characters long, with at least one uppercase letter, one special character, and one number';
        }

        if (formData.password !== formData.confirmPassword) {
            validationErrors.confirmPassword = 'Passwords do not match';
        }

        if (Object.keys(validationErrors).length === 0) {
            const queryParams = new URLSearchParams(location.search);
            const token = queryParams.get('token');

            try {
                const items = {
                    password: formData.password,
                    token: token,
                };
                const response = await changePassword(items);
                if (response['status']) {
                    navigate('/logIn');
                } else {
                    alert(response['msg']);
                }
            } catch (error) {
                alert('An error occurred while changing the password. Please try again.');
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
                        Reset Password
                    </p>
                    <p className="w-[287px] mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
                        Fill out the below fields to reset your password
                    </p>
                </div>
                <div className="ml-[20px] mr-[20px] mt-[26px]">

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className={`w-[95%] h-[58px] mt-[16px] p-2 text-white ${errors.password ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
                        />
                        <div
                            className="w-[30px] h-[30px] flex items-center justify-center absolute right-5 top-11 transform -translate-y-1/2"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <img
                                src={showPassword ? "src/assets/images/eye-closed.png" : "src/assets/images/eye-open.png"}
                                alt="Toggle Password Visibility"
                            />
                        </div>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
                    
                    {hasStartedTypingPassword && (
                        <div className="mt-2 p-2 bg-gray-800 rounded-lg border border-gray-700">
                            <p className="text-sm font-semibold text-gray-300 mb-1">Password must meet the following requirements:</p>
                            <ul className="list-disc pl-4">
                                <li className={`text-sm ${passwordConditions.length ? 'text-green-400' : 'text-red-400'}`}>At least 8 characters</li>
                                <li className={`text-sm ${passwordConditions.uppercase ? 'text-green-400' : 'text-red-400'}`}>At least one uppercase letter</li>
                                <li className={`text-sm ${passwordConditions.specialChar ? 'text-green-400' : 'text-red-400'}`}>At least one special character</li>
                                <li className={`text-sm ${passwordConditions.number ? 'text-green-400' : 'text-red-400'}`}>At least one number</li>
                            </ul>
                        </div>
                    )}
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm Password"
                            className={`w-[95%] h-[58px] mt-[16px] p-2 ${errors.confirmPassword ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] text-white rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
                        />
                        <div
                            className="w-[30px] h-[30px] flex items-center justify-center absolute right-5 top-11 transform -translate-y-1/2"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            <img
                                src={showConfirmPassword ? "src/assets/images/eye-closed.png" : "src/assets/images/eye-open.png"}
                                alt="Toggle Password Visibility"
                            />
                        </div>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword}</p>}
                    <button
                        className="w-[335px] h-[49px] mt-[300px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl relative z-40 text-white text-xl font-bold font-urbanist text-center pt-[10px]"
                        onClick={handleSubmit}
                    >
                        Change Password
                    </button>
                </div>
            </div>
            <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
        </div>
    );
}
