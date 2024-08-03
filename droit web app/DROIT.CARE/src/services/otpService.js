import axios from "axios";
import { getOTP, resentOtp, verifyOtp } from "./apiUrlConstants";

const checkOtp = async (userId, otp) => {
    try {
        const response = await axios.get(`${verifyOtp}${userId}/${otp}`);

        if (response.status === 200) {
            // Successful response
            return response.data;
        } else {
            // Handle non-200 status codes
            console.error("Error:", response.status, response.statusText);
            alert(`An error occurred: ${response.data?.message || 'Unknown error'}`);
            return { status: false, message: 'Error occurred' };
        }
    } catch (error) {
        // Handle network or other errors
        console.error("Network Error:", error.message);
        alert(`An error occurred: ${error.message || 'Network error'}`);
        return { status: false, message: 'Network error' };
    }
};

const resendOtpService = async (email,userId) => {
    try {
        const response = await axios.patch(`${resentOtp}/${userId}`,
            {
                email: email,
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );

        if (response.status === 200) {
            // Successful response
            return response.data;
        } else {
            // Handle non-200 status codes
            console.error("Error:", response.status, response.statusText);
            alert(`An error occurred: ${response.data?.message || 'Unknown error'}`);
            return { status: false, message: 'Error occurred' };
        }
    } catch (error) {
        // Handle network or other errors
        console.error("Network Error:", error.message);
        alert(`An error occurred: ${error.message || 'Network error'}`);
        return { status: false, message: 'Network error' };
    }
}

const getOtpForVerification = async(items)=>{
    try{
        const response = await axios.post(`${getOTP}`,items,{
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if(response.status === 200){
            return response.data;
        }else{
            console.error("Error:", response.status, response.statusText);
            alert(`An error occurred: ${response.data?.message || 'Unknown error'}`);
            return { status: false, message: 'Error occurred' };
        }
    }catch(error){
        console.error("Network Error:", error.message);
        alert(`An error occurred: ${error.message || 'Network error'}`);
        return { status: false, message: 'Network error' };
    }
}
export {checkOtp,resendOtpService,getOtpForVerification};
