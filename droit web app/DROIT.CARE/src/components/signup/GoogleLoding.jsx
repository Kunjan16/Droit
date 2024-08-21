import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userData } from "../../services/userService";
import { checkUserDetails } from "../../services/userDetailsServices";
import { getOtpForVerification } from "../../services/otpService";
import { useAuth } from "@/contexts/AuthContext";
import { Loader } from "../elements";
import { toast } from "react-toastify";

export default function GoogelLoginCheck() {
	const { user, isAuthenticated } = useAuth0();
	const { setUser } = useAuth();
	const navigate = useNavigate();

	const checkGoogleUserLogin = async () => {
		// console.log(user);

		if (isAuthenticated && user) {
			console.log("User:", user);

			// Fetch user details
			const userdetail = await userData(user.email);
			console.log("User Details:", userdetail);

			if (userdetail.status) {
				if (userdetail.data.is_verified) {
					const userData = {
						id: userdetail?.data?._id,
						email: userdetail?.data?.email,
						name: userdetail?.data?.name,
						picture: user?.picture,
					};
					// console.log(userData);
					setUser(userData);

					localStorage.setItem("user", JSON.stringify(userData));
					const res = await checkUserDetails(userdetail.data._id);
					console.log("Check User Details:", res);
					if (res.status === true) {
						toast.success("✔️ logged in successfully");
						navigate("/", { state: { isGoogleLogin: true } });
					} else {
						navigate("/user-details", { state: { id: userdetail.data._id, isGoogleLogin: true } });
					}
				} else {
					const data = {
						email: user.email,
						id: userdetail.data._id,
					};
					var res = await getOtpForVerification(data);
					if (res.status === true) {
						// alert("Verify With OTP sent to your email");
						toast.info("OTP sent to your email for verification");
						navigate("/otp-verify", { state: { user: { email: user.email, id: data.id } } });
					}
				}
			} else {
				toast.error("⚠️ User not registered! sign up");
				navigate("/sign-up");
			}
		} else {
			toast.error("���️ Login failed! try again");
			navigate("/login");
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
