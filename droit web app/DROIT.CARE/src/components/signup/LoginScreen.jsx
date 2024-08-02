import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/loginService';
import { jwtDecode } from 'jwt-decode';
import { checkUserDetails } from '../../services/userDetailsServices';
import { userData } from '../../services/userService';
import { getOtpForVerification } from '../../services/otpService';
import { useAuth0 } from "@auth0/auth0-react";

export default function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const { loginWithPopup } = useAuth0();
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const useLogin = async () => {
        try {
            await loginWithPopup();
            navigate('/google-check');
        } catch (error) {
            console.error("Login failed", error);
        } 
    };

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
            case 'password':
                if (!value) {
                    newErrors.password = 'Password is required';
                } else {
                    newErrors.password = '';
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
                    password: formData.password,
                };

                console.log(items);
                const response = await loginUser(items);
                console.log(response['accessToken']);
                localStorage.setItem('token', response['accessToken'])
                const token = jwtDecode(response['accessToken']);
                const userId = token.id;
                const user = await userData(token.email);
                if (user.status == true) {
                    console.log(user.data);
                    if (user.data[0].is_verified) {
                        const res = await checkUserDetails(userId);
                        console.log(res);
                        if (res.status == true) {
                            navigate('/login-success', { state: { isGoogleLogin: false } })
                        }
                        else {
                            navigate('/user-details', { state: { id: userId, isGoogleLogin: false } })
                        }
                    } else {
                        const data = {
                            email: token.email,
                            id: userId
                        }
                        var res = await getOtpForVerification(data);
                        if (res.status == true) {
                            alert('Verify With OTP sent to your email')
                            navigate('/otp-verify', { state: { user: { email: token.email, id: userId } } })
                        }
                    }
                }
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
                        Sign In
                    </p>
                    <p className="w-[287px] mt-[9px] text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
                        Login to Droit to Book Your Appointment Today!
                    </p>
                </div>
                <div className="ml-[20px] mr-[20px] mt-[26px]">
                    <input
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className={`w-[95%] h-[58px] mt-[16px] p-2 text-white ${errors.email ? 'border-red-500' : 'border-white/opacity-40'} bg-[#5f6375] rounded-lg border backdrop-blur-sm text-sm font-light font-['Poppins']`}
                    />
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}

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
                    {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
                    <p onClick={() => {
                        navigate('/forget-password')
                    }} className="text-[#f4f4f4] text-sm font-semibold font-urbanist capitalize leading-snug ml-[60%] cursor-pointer mt-[16px] mr-[0%] relative z-40">Forget Password?</p>
                    <div className="flex items-center gap-[5px] mt-[30px]">
                        <div className="flex-grow border-t border-white/50"></div>
                        <span className="text-white text-sm font-normal font-['Poppins']">Or</span>
                        <div className="flex-grow border-t border-white/50"></div>
                    </div>
                    <div className="w-[335px] h-[49px] mt-[30px] ml-[10px] cursor-pointer relative bg-white rounded-3xl flex items-center" onClick={useLogin}>
                        <img className="w-[37.54px] h-[37.54px] absolute left-[57%] top-[6px]" src="src/assets/images/google-logo.png" alt="Google" />
                        <span className="text-black text-base font-bold font-sansation ml-[40%] ">Google</span>
                    </div>
                    <button
                        className="w-[335px] h-[49px] mt-[225px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl relative z-40 text-white text-xl font-bold font-urbanist text-center pt-[10px]"
                        onClick={handleSubmit}
                    >
                        Login
                    </button>
                    <p className="text-center mb-[22px] relative z-40"><span className="text-white text-sm font-medium font-['Poppins']">Don’t have an account?</span><span className="text-[#5fd7ed] text-sm font-medium font-['Poppins'] cursor-pointer" onClick={() => {
                        navigate('/sign-up')
                    }}> Sign up</span></p>
                </div>
            </div>
            <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />

        </div>
    );
}
