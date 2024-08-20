const UserDetails = require('../modles/userDetails'); // Adjust the path as needed

const addUserDetails = async (req, res) => {
    const data = {
        dob: req.body.dob,
        cityOfResidence: req.body.cityOfResidence,
        gender: req.body.gender,
        userId: req.body.userId,
    };

    try {
        const userData = new UserDetails(data);
        await userData.save();
        res.status(201).send({ status: true, msg: "User details added successfully" });
    } catch (error) {
        console.error('Error adding user details:', error);
        res.status(500).send({ status: false, msg: "User details not added due to some error." });
    }
}

const getUserDetails = async (req, res) => {
    const userId = req.params.userId;
    try {
        // Log the userId being queried
        console.log('Fetching details for userId:', userId);

        // Fetch user details
        const userDetail = await UserDetails.findOne({ userId: userId });

        // Log the detail fetched
        console.log('Found User Detail:', userDetail);

        // Check if the user detail was found
        if (!userDetail) {
            return res.status(200).send({ status: false, msg: "User details not found." });
        }

        // Send the found user detail
        res.status(200).send({ status: true, data: userDetail });
    } catch (error) {
        // Log the error details
        console.error('Error fetching user details:', error);
        res.status(500).send({ status: false, msg: "User details not found due to some error." });
    }
}

const updateDetails = async (req, res) => {
    const userId = req.params.userId;
    const updatedData = {
        dob: req.body.dob,
        cityOfResidence: req.body.cityOfResidence,
        gender: req.body.gender,
    };

    try {
        // Log the data being updated
        console.log('Updating details for userId:', userId, 'with data:', updatedData);

        // Find the user by userId and update their details
        const userDetail = await UserDetails.findOneAndUpdate(
            { userId: userId },
            updatedData,
            { new: true, runValidators: true }
        );

        // Check if the user was found and updated
        if (!userDetail) {
            return res.status(404).send({ status: false, msg: "User details not found." });
        }

        // Log the updated user details
        console.log('Updated User Detail:', userDetail);

        // Send the updated user detail as response
        res.status(200).send({ status: true, msg: "User details updated successfully", data: userDetail });
    } catch (error) {
        // Log the error details
        console.error('Error updating user details:', error);
        res.status(500).send({ status: false, msg: "User details not updated due to some error." });
    }
}


module.exports = {
    addUserDetails,
    getUserDetails,
    updateDetails,
}
