import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createNewUser, userData } from "../../services/userService";
import { toast } from "react-toastify";
import { useAuth } from "@/contexts/AuthContext";
import { checkUserDetails } from "@/services/userDetailsServices";
import { Loader } from "../elements";

export default function GoogelLoginCheckSignUp() {
	const { user, isAuthenticated } = useAuth0();
	const navigate = useNavigate();
	const { setUser } = useAuth();

	const checkGoogleUserLogin = async () => {
		console.log(user.picture);
		if (isAuthenticated && user) {
			console.log(1);
			let res = await userData(user.email);
			console.log(res);
			if (!res.status) {
				const items = {
					name: user.name,
					email: user.email,
					password: "",
					is_verified: true,
				};
				const response = await createNewUser(items);
				console.log(response);
				navigate("/user-details", { state: { id: response.user.id, isGoogleLogin: true } });
			} else {
				console.log(res);
				const userData = {
					id: res?.data?._id,
					email: res?.data?.email,
					name: res?.data?.name,
					picture: user?.picture,
				};
				console.log(userData);
				setUser(userData);
				localStorage.setItem("user", JSON.stringify(userData));
				const data = await checkUserDetails(userData.id);
				console.log("Check User Details:", res);
				if (data.status === true) {
					toast.success("✔️ Already Signed Up");
					navigate("/", { state: { isGoogleLogin: true } });
				} else {
					navigate("/user-details", { state: { id: userData.id, isGoogleLogin: true } });
				}
			}
		} else {
			toast.error("Invalid email id! try again with a different email!");
			navigate("/sign-up");
		}
	};

	useEffect(() => {
		checkGoogleUserLogin();
	}, []);
	return (
		<div>
			<Loader />
		</div>
	);
}
