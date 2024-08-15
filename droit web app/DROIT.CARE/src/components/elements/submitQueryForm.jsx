import { serverUrl } from "@/services/apiUrlConstants";
import axios from "axios";

const submitQueryForm = async (item) => {
	try {
		const res = await axios.post(`${serverUrl}uploadQuery`, item, {
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
			},
		});
		return res.data;
	} catch (error) {
		return `An error occured: ${error}`;
	}
};

function showPopup(title, message) {
	const popupContainer = document.getElementById("popup-container");
	const popupTitle = document.getElementById("popup-title");
	const popupMessage = document.getElementById("popup-message");

	popupTitle.innerText = title;
	popupMessage.innerText = message;

	popupContainer.classList.remove("hidden");
}

function closePopup() {
	const popupContainer = document.getElementById("popup-container");
	popupContainer.classList.add("hidden");
}

export { submitQueryForm, showPopup, closePopup };
