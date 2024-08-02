import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createNewUser, userData } from '../../services/userService';
import { useAuth0 } from "@auth0/auth0-react";

export default function SignUp() {
    const { loginWithPopup } = useAuth0();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [passwordConditions, setPasswordConditions] = useState({
        length: false,
        uppercase: false,
        specialChar: false,
        number: false,
    });

    const [hasStartedTypingPassword, setHasStartedTypingPassword] = useState(false);

    const navigate = useNavigate();

    const handleSignup = async () => {
        try {
          await loginWithPopup({
            screen_hint: "signup",
          });
          navigate('/google-check-signup')
        } catch (error) {
          console.error("Signup failed", error);
          alert("Signup failed", error)
        }
      };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        validateField(name, value);

        if (name === 'password') {
            setHasStartedTypingPassword(true);
        }
    };

    const validateField = (name, value) => {
        let newErrors = { ...errors };

        switch (name) {
            case 'name':
                newErrors.name = !value ? 'Full Name is required' : '';
                break;
            case 'email':
                if (!value) {
                    newErrors.email = 'Email is required';
                } else if (!isValidEmail(value)) {
                    newErrors.email = 'Invalid email format';
                } else {
                    newErrors.email = '';
                }
                break;
            case 'password':
                validatePassword(value);
                newErrors.password = !value ? 'Password is required' : '';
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

    const validatePassword = (password) => {
        const length = password.length >= 8;
        const uppercase = /[A-Z]/.test(password);
        const specialChar = /[@$!%*?&]/.test(password);
        const number = /\d/.test(password);

        setPasswordConditions({ length, uppercase, specialChar, number });
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async () => {
        console.log('signing up');
        const validationErrors = {};
    
        // Validate required fields
        Object.keys(formData).forEach((key) => {
            if (!formData[key]) {
                validationErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
            }
        });
    
        // Validate password conditions
        if (!Object.values(passwordConditions).every(Boolean)) {
            validationErrors.password = 'Password does not meet all requirements';
        }
    
        // Validate password match
        if (formData.password !== formData.confirmPassword) {
            validationErrors.confirmPassword = 'Passwords do not match';
        }
    
        // If there are validation errors, set them and return
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
    
        // Proceed with API calls if no validation errors
        try {
            const res = await userData(formData.email);
    
            // Check if user already exists
            if (!res.status) {
                const items = {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                };
                const response = await createNewUser(items);
    
                if (response.status) {
                    navigate('/otp-verify', { state: { email: formData.email, user: response.user, isGoogleLogin: false } });
                } else {
                    alert('User creation failed. Please try again.');
                }
            } else {
                alert('User already exists.');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred while creating the user. Please try again.');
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
                    Sign Up
                </p>
                <p className="w-[287px] mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
                    Create Your Account and Book Your Appointment Today!
                </p>
            </div>
            <div className="ml-[20px] mr-[20px] mt-[26px]">
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className={`w-[95%] h-[58px] p-2 mt-[16px] text-white ${errors.name ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className={`w-[95%] h-[58px] mt-[16px] p-2 text-white ${errors.email ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}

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
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-medium">{errors.confirmPassword}</p>}
            </div>
            <div className="p-2 flex items-center gap-[5px] mt-[30px]">
                    <div className="flex-grow border-t border-white/50"></div>
                    <span className="text-white text-sm font-normal font-['Poppins']">Or</span>
                    <div className="flex-grow border-t border-white/50"></div>
                </div>
                <div className=" w-[335px] h-[49px] mt-[30px] ml-[25px] cursor-pointer relative bg-white rounded-3xl flex items-center" onClick={handleSignup}>
                    <img className="w-[37.54px] h-[37.54px] absolute left-[70%] top-[6px]" src="src/assets/images/google-logo.png" alt="Google" />
                    <span className="text-black text-left text-base font-bold font-sansation ml-[30%] ">Sign Up Google</span>
                </div>
                <button
                    onClick={handleSubmit}
                    className="w-[335px] h-[49px] bg-gradient-to-r from-[#5fd7ed] to-[#2368a8] rounded-3xl relative z-40 mt-[250px]">
                    Sign Up
                </button>
            <p className="text-center mb-[27px]"><span className="text-white text-sm font-medium font-['Poppins']">Already have an account?</span><span onClick={()=>{navigate("/logIn")}} className="text-[#5fd7ed] text-sm font-medium font-['Poppins'] cursor-pointer relative z-40"> Sign In</span></p>
            
        </div>
        <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
        
        </div>
    );
}
