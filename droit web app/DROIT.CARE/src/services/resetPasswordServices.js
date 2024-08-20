import axios from "axios";
import { passwordUpdate, resetPassword } from "./apiUrlConstants";

const requestPasswordLink = async (item) => {
	try {
		var response = await axios.patch(passwordUpdate, item, {
			headers: {
				"Content-Type": "application/json",
			},
		});
		console.log(response);
		return response?.data?.message;
	} catch (error) {
		alert("An Error occured. Please try agmin later.");
	}
};

const changePassword = async (item) => {
	try {
		var response = await axios.post(resetPassword, item, {
			headers: {
				"Content-Type": "application/json",
			},
		});
		console.log(response);
		return response.data;
	} catch (error) {
		console.error(error);
		alert(error.response.data.message ? "Access Denied! Unauthorized access" : "internal server error");
	}
};

export { requestPasswordLink, changePassword };
