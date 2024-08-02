import axios from "axios";
import { passwordUpdate, resetPassword } from "./apiUrlConstants";

const requestPasswordLink = async (item) => {
    try {
        var response = await axios.post(passwordUpdate, item, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        alert('An Error occured. Please try agmin later.')
    }
}

const changePassword = async (item) => {
    try {
        var response = await axios.post(resetPassword, item, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        alert('An Error occured. Please try agmin later.')
    }
}

export { requestPasswordLink, changePassword }