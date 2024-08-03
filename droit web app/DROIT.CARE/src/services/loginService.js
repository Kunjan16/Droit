import axios from "axios"
import { login, logOut } from "./apiUrlConstants"

const loginUser = async(item)=>{
    try {
        var response = await axios.post(login,item,{
            headers:{
                'Content-Type':'application/json'
            }
        });
        if(response.status == 201){
            return response.data;
        }else{
            alert(response.data['msg'])
        }
    } catch (error) {
        alert('An Error occured. Please try agmin later.')
    }
}


const logOutUser = async()=>{
    const token = localStorage.getItem('token');
    try {
        var res = await axios.post(logOut,{},{
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return res.data
    } catch (error) {
        alert("Something went wrong. Try Again later")
    }
}

export {loginUser,logOutUser}