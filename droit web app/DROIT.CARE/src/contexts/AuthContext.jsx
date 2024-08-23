/* eslint-disable react/prop-types */
// src/context/AuthContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { checkUserDetails } from "@/services/userDetailsServices";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const token = localStorage.getItem("token");
		const storedUser = JSON.parse(localStorage.getItem("user"));

		if (token || storedUser) {
			try {
				if (token) {
					const decodedToken = jwtDecode(token);
					const now = Math.floor(Date.now() / 1000);

					if (decodedToken.exp > now) {
						authenticateUser(storedUser, token);
					} else {
						handleLogout();
					}
				} else if (storedUser) {
					authenticateUser(storedUser);
				}
			} catch (error) {
				console.error("Error during authentication", error);
				handleLogout();
			}
		}
	}, [navigate]);

	const authenticateUser = async (storedUser) => {
		if (storedUser) {
			try {
				const { data } = await checkUserDetails(storedUser.id);
				const userData = data || storedUser;
				console.log(data);
				setUser({
					id: userData._id || storedUser.id,
					userId: data?.userId,
					name: storedUser?.name,
					email: storedUser?.email,
					gender: userData?.gender,
					dob: userData?.dob,
					city: userData?.cityOfResidence,
					contact: userData?.contact || 7777777777,
					picture: storedUser?.picture,
				});
				setIsAuthenticated(true);
			} catch (error) {
				console.error("Error fetching user details", error);
				handleLogout();
			}
		} else {
			handleLogout();
		}
	};

	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
		setIsAuthenticated(false);

		// Remove OAuth and Auth0 cookies
		clearCookies([
			"access_token",
			"auth0.vJ5xreb84RsqfOTOzBQ9jF77Rtabo6q5.is.authenticated",
			"_legacy_auth0.vJ5xreb84RsqfOTOzBQ9jF77Rtabo6q5.is.authenticated",
		]);

		toast.success("✔️ Logged out successfully");
		navigate("/");
	};

	const clearCookies = (cookieNames) => {
		cookieNames.forEach((cookieName) => {
			document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
		});
	};

	return (
		<AuthContext.Provider value={{ user, isAuthenticated, setUser, logout: handleLogout, isOpen, setIsOpen }}>{children}</AuthContext.Provider>
	);
};

export const useAuth = () => useContext(AuthContext);
