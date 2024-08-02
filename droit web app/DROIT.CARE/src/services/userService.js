import axios from "axios";
import { createUser, getUserData } from "./apiUrlConstants";

const createNewUser = async (item) => {
    try {
        const response = await axios.post(createUser,item,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        console.log(response.data);
        return response.data
    } catch (error) {
        alert(error)
    }
};

const userData = async(email)=>{
    try{
        const response = await axios.get(`${getUserData}${email}`);
        if(response.status == 200){
            return response.data
        }
    }catch(error){
        alert(error)
    }
}

export {createNewUser,userData};
