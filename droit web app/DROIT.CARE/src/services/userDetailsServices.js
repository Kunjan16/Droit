import axios from "axios"
import { addUserDetails, getUserDetails } from "./apiUrlConstants"


const postUserDetails = async (item) => {
    try {
        const response = await axios.post(addUserDetails, item, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.status == 201) {
            return response.data;
        } else {
            alert(response.data['msg'])
        }
    } catch (error) {
        alert('Something went wrong try again later!')
    }
}

const checkUserDetails = async (userId) => {
    console.log(userId);
    try {
        const response = await axios.get(`${getUserDetails}${userId}`);
        console.log(response.data);
        if (response.status == 200) {
            return response.data;
        }
    } catch (error) {
        console.log(error);
        alert('Something went wrong try again later!')
    }
}

export { postUserDetails, checkUserDetails }