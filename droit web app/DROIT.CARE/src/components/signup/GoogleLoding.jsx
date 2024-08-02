import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userData } from "../../services/userService";
import { checkUserDetails } from "../../services/userDetailsServices";
import { getOtpForVerification } from "../../services/otpService";

export default function GoogelLoginCheck(){
    const { user, isAuthenticated } = useAuth0();
    const navigate = useNavigate();


    const checkGoogleUserLogin = async ()=>{
        console.log(user);
    if (isAuthenticated && user) {
        console.log('User:', user);

        // Fetch user details
        const userdetail = await userData(user.email);
        console.log('User Details:', userdetail);

        if (userdetail.status) {
            if (userdetail.data[0].is_verified) {
                const res = await checkUserDetails(userdetail.data[0].id);
                console.log('Check User Details:', res);
                if (res.status === true) {
                    navigate('/login-success', { state: { isGoogleLogin: true } });
                } else {
                    navigate('/user-details', { state: { id: userdetail.data[0].id, isGoogleLogin: true } });
                }
            } else {
                const data = {
                    email: user.email,
                    id: userdetail.data[0].id
                };
                var res = await getOtpForVerification(data);
                if (res.status === true) {
                    alert('Verify With OTP sent to your email');
                    navigate('/otp-verify', { state: { user: { email: user.email, id: data.id } } });
                }
            }
        } else {
            alert('User Not Found. Please Sign Up');
            navigate('/sign-up')
        }
    } else {
        alert('Authentication failed. Please try again.');
        navigate('/logIn');
    }}

    useEffect(()=>{
        checkGoogleUserLogin()
    },[])
    return(
        <div>
            <p>Loding....</p>
        </div>
    );
}