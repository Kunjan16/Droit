/* eslint-disable react/prop-types */
// src/context/AuthContext.js
import { checkUserDetails } from "@/services/userDetailsServices";
import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState({
		id: "",
		name: "",
		gender: "",
		email: "",
		contact: "",
		dob: null,
		city: "",
		picture: "",
	});
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const token = localStorage.getItem("token");
		const storedUser = JSON.parse(localStorage.getItem("user"));

		console.log("token = ", token);
		console.log("storedUser", storedUser);

		if (token || storedUser) {
			try {
				if (token) {
					const decodedToken = jwtDecode(token);
					const now = Math.floor(Date.now() / 1000);

					if (decodedToken.exp + 60000 > now) {
						// Token is valid, restore user from localStorage if available
						if (storedUser) {
							checkUserDetails(storedUser.id).then((data) => {
								if (data) {
									setUser({
										id: data?.data?._id,
										name: storedUser.name,
										email: storedUser.email,
										gender: data?.data?.gender,
										dob: data?.data?.dob,
										city: data?.data?.cityOfResidence,
										contact: 7777777777,
									});
									setIsAuthenticated(true);
								} else {
									setUser(storedUser);
									setIsAuthenticated(true);
								}
							});
						} else {
							// If no user in localStorage, log out
							setIsAuthenticated(false);
							logout();
						}
					} else {
						// Token has expired, clear everything and navigate to login
						setIsAuthenticated(false);
						logout();
					}
				} else if (storedUser) {
					// If only storedUser is present (e.g., Google login without token)
					checkUserDetails(storedUser.id).then((data) => {
						if (data) {
							// console.log(storedUser);

							setUser({
								id: data?.data?._id,
								name: storedUser.name,
								email: storedUser.email,
								gender: data?.data?.gender,
								dob: data?.data?.dob,
								city: data?.data?.cityOfResidence,
								contact: 7777777777,
								picture: storedUser.picture,
							});
							setIsAuthenticated(true);
						} else {
							setUser(storedUser);
							setIsAuthenticated(true);
						}
					});
					setUser(storedUser);
					setIsAuthenticated(true);
				}
			} catch (error) {
				console.error("Error during authentication", error);
				logout();
			}
		}
	}, [navigate]);

	const logout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
		setIsAuthenticated(false);

		// Remove Google OAuth cookie (if present)
		const cookies = document.cookie.split(";");
		for (let i = 0; i < cookies.length; i++) {
			const cookie = cookies[i].trim();
			if (cookie.startsWith("access_token=")) {
				const cookieName = cookie.substring(0, cookie.indexOf("="));
				document.cookie = cookieName + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
				break;
			}
		}

		// Remove Auth0 cookies (if present)
		const auth0Cookies = [
			"auth0.vJ5xreb84RsqfOTOzBQ9jF77Rtabo6q5.is.authenticated",
			"_legacy_auth0.vJ5xreb84RsqfOTOzBQ9jF77Rtabo6q5.is.authenticated",
		];
		for (const cookieName of auth0Cookies) {
			document.cookie = cookieName + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
		}

		toast.success("✔️ Logged out successfully");
		navigate("/"); // Redirect to login page
	};

	return <AuthContext.Provider value={{ user, isAuthenticated, setUser, logout, isOpen, setIsOpen }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
