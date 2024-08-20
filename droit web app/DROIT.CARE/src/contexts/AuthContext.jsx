/* eslint-disable react/prop-types */
// src/context/AuthContext.js
import { checkUserDetails } from "@/services/userDetailsServices";
import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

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
	});
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const token = localStorage.getItem("token");
		const storedUser = JSON.parse(localStorage.getItem("user"));

		console.log(token);
		console.log(storedUser);

		if (token) {
			console.log(1);
			try {
				const decodedToken = jwtDecode(token);
				const now = Math.floor(Date.now() / 1000);

				if (decodedToken.exp + 60000 > now) {
					// Token is valid, restore user from localStorage if available
					if (storedUser) {
						// console.log(storedUser);
						checkUserDetails(storedUser.id).then((data) => {
							if (data) {
								console.log(data);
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
								// setUser(storedUser);
								setIsAuthenticated(false);
								logout();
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
			} catch (error) {
				console.error("Invalid token", error);
				logout();
			}
		}
	}, [navigate]);

	const logout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
		navigate("/"); // Redirect to login page
	};

	return <AuthContext.Provider value={{ user, isAuthenticated, setUser, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
