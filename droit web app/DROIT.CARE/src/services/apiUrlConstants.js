// const serverUrl = "http://localhost:3000/api/";
const serverUrl = "https://droit.care/api/";

const addHealthFormDetailApi = `${serverUrl}submitHealthForm`;
const createUser = `${serverUrl}create-user`;
const verifyOtp = `${serverUrl}getOtpDetails/`;
const resentOtp = `${serverUrl}resend-otp`;
const login = `${serverUrl}login`;
const passwordUpdate = `${serverUrl}update-password`;
const resetPassword = `${serverUrl}reset-password`;
const addUserDetails = `${serverUrl}addUserDetails`;
const getUserDetails = `${serverUrl}getUserDetails/`; //get user details like gender and all
const getUserData = `${serverUrl}get-user/`;
const getOTP = `${serverUrl}verification-otp`;
const logOut = `${serverUrl}logout`;
const getSearchData = `${serverUrl}fetch-search-data` //search data api
const updateUserDetails = `${serverUrl}updaste-user-details/` //send user id in params   

				/**
				 * sample data 
				 * {
						"dob": "1990-01-01",
						"cityOfResidence": "New York",
						"gender": "Male"
					}*/

export {
	getUserData,
	addHealthFormDetailApi,
	logOut,
	getOTP,
	createUser,
	verifyOtp,
	resentOtp,
	login,
	passwordUpdate,
	resetPassword,
	addUserDetails,
	getUserDetails,
	serverUrl,
	getSearchData,
	updateUserDetails
};
