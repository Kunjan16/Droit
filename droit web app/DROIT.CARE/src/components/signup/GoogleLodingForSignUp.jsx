import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createNewUser, userData } from "../../services/userService";

export default function GoogelLoginCheckSignUp() {
    const { user, isAuthenticated } = useAuth0();
    const navigate = useNavigate();


    const checkGoogleUserLogin = async () => {
        console.log(user);
        if (isAuthenticated && user) {
            const res = await userData(user.email);
            if (!res.status) {
                const items = {
                    name: user.name,
                    email: user.email,
                    password: "",
                    is_verified: true,
                };
                const response = await createNewUser(items);
                console.log(response);
                navigate('/user-details', { state: { id: response.user.id, isGoogleLogin: true } })
            } else {
                navigate('/logIn');
                alert(res.msg);
            }
        } else {
            alert('Authentication failed. Please try again.');
            navigate('/logIn');
        }
    }

    useEffect(() => {
        checkGoogleUserLogin()
    }, [])
    return (
        <div>
            <p>Loding....</p>
        </div>
    );
}