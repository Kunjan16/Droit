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
		toast.success("✔️ Logged out successfully");
		navigate("/"); // Redirect to login page
	};

	return <AuthContext.Provider value={{ user, isAuthenticated, setUser, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
