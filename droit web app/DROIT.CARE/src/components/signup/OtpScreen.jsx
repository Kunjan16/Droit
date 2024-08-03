import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { checkOtp,  resendOtpService } from '../../services/otpService';

export default function OTP() {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(30);
    const [canResend, setCanResend] = useState(false);
    const location = useLocation();
    const { user } = location.state || {};
    const navigate = useNavigate();
    // Function to handle OTP input change
    const handleChange = (e, index) => {
        const { value } = e.target;
        if (/^[0-9]$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            // Automatically focus on the next input field
            if (index < otp.length - 1 && value) {
                document.getElementById(`otp-${index + 1}`).focus();
            }
        } else {
            // Remove character on backspace
            if (e.nativeEvent.inputType === 'deleteContentBackward') {
                const newOtp = [...otp];
                newOtp[index] = '';
                setOtp(newOtp);

                // Automatically focus on the previous input field
                if (index > 0) {
                    document.getElementById(`otp-${index - 1}`).focus();
                }
            }
        }
    };

    // Timer effect
    useEffect(() => {
        if (timer === 0) {
            setCanResend(true);
            return;
        }
        // Set up the interval
        const interval = setInterval(() => {
            setTimer((prevTimer) => {
                if (prevTimer <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prevTimer - 1;
            });
        }, 1000);

        // Clear interval on component unmount
        return () => clearInterval(interval);
    }, [timer]);

    // Format timer display
    const formatTime = (seconds) => {
        const secs = seconds % 60;
        return `${secs < 10 ? `0${secs}` : secs}`;
    };

    const handleSubmit = async () => {
        // Convert OTP array to string
        const otpValue = otp.join('');

        try {
            console.log(user.id);
            // Call the checkOtp function
            const result = await checkOtp(user.id, otpValue);

            // Check the result of OTP verification
            if (result.status === true) {
                // OTP verification successful
                alert('OTP verified successfully:', result.message);
                // navigate('/success'); // Example: Redirect to a success page
                navigate('/user-details', {state: {id: user.id,isGoogleLogin: false}})
            } else {
                // OTP verification failed
                console.error('OTP verification failed:', result.message);
                alert(`Verification failed: ${result.message}`);
            }
        } catch (error) {
            // Handle unexpected errors
            console.error('An unexpected error occurred:', error);
            alert(`An unexpected error occurred: ${error.message || 'Unknown error'}`);
        }
    };

    const resendCode =async () => {
        // Logic to resend OTP code
        console.log('Resend OTP code');
        // Reset timer and disable resend button
        await resendOtpService(user.email,user.id).then((val)=>{
            if(val['status']){
                console.log('OTP resend successfully');
                alert(val['message']);
            }else{
                console.log('OTP resend failed');
                alert(val['message']);
            }
        });
        setTimer(30);
        setCanResend(false);
    };

    return (
        <div className='relative max-w-md w-full wrapper mx-auto overflow-hidden bg-[#3D425B]'>
        <img src="src/assets/images/logo.png" alt="Logo" className='w-[125px] h-[30.09px] mt-[49px] mr-[21px] ml-[30px]' />
        <img src="src/assets/images/Vector.png" alt="Vector" className='absolute top-0 right-0' />
        <img src="src/assets/images/light-blue-circle.png" alt="Light Blue Circle" className='absolute bottom-0 left-0' />
    
        <div className="mt-[36.91px] ml-[20px]">
            <p className="text-cyan-300 text-[32px] mr-[119px] font-bold font-sansation leading-9">
                OTP Verification
            </p>
            <p className="w-[287px] text-left mr-[68px] mb-[32px]">
                <span className="text-zinc-100 text-lg font-semibold font-urbanist capitalize leading-snug">
                    We have sent a verification code on
                </span>
                <span className="text-cyan-300 text-lg font-semibold font-['Urbanist'] underline lowercase leading-snug" style={{ marginLeft: '8px' }}>
                    {user.email}
                </span>
            </p>
            <div className="flex space-x-5 mb-4">
                {otp.map((value, index) => (
                    <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        value={value}
                        onChange={(e) => handleChange(e, index)}
                        className="w-[69px] h-[69px] bg-[#5f6375] rounded-lg border border-white/opacity-40 backdrop-blur-sm text-xl text-center"
                        maxLength="1"
                    />
                ))}
            </div>
            <p className="text-center text-white text-sm font-normal font-['Poppins'] leading-[25px] ml-[105px] mr-[117.5px]">
                {canResend ? (
                    <span 
                        className="text-cyan-300 cursor-pointer relative z-40 cursor:pointer" 
                        onClick={resendCode}
                    >
                        Resend code
                    </span>
                ) : (
                    <span>
                        Resend code in <span className="text-cyan-300 text-sm font-bold font-['Poppins'] leading-[25px]">{formatTime(timer)}s</span>
                    </span>
                )}
            </p>
            <button
                className="w-[335px] h-[49px] mt-[330px] relative z-40 mb-[69px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl"
                onClick={handleSubmit}
            >
                Verify
            </button>
        </div>
        <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
        
        </div>
    );
}
