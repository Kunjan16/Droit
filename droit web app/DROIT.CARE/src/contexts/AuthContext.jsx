/* eslint-disable react/prop-types */
// src/context/AuthContext.js
import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const navigate = useNavigate();

	useEffect(() => {
		const token = localStorage.getItem("token");
		const storedUser = JSON.parse(localStorage.getItem("user"));

		console.log(token);
		console.log(storedUser);

		if (token) {
			try {
				const decodedToken = jwtDecode(token);
				const now = Math.floor(Date.now() / 1000);

				if (decodedToken.exp > now) {
					// Token is valid, restore user from localStorage if available
					if (storedUser) {
						setUser(storedUser);
					} else {
						// If no user in localStorage, log out
						logout();
					}
				} else {
					// Token has expired, clear everything and navigate to login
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

	return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
