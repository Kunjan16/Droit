const userDetails = require('../modles/dbDetails').db.UserDetails;

const addUserDetails = async (req, res) => {
    const data =  {
        dob: req.body.dob,
        cityOfResidence: req.body.cityOfResidence,
        gender: req.body.gender,
        userId: req.body.userId,
    };

    try {
        const userData = await userDetails.create(data);
        res.status(201).send({ status: true, msg: "User details added successfully" });
    } catch (error) {
        console.log(error);
        res.status(200).send({ status: false, msg: "User Details not added due to some error." })
    }
}

const getUserDetails = async (req, res) => {
    const id = req.params.userId;
    try {
        // Log the userId being queried
        console.log('Fetching details for userId:', id);

        // Fetch user details
        const userDetail = await userDetails.findOne({
            where: {
                userId: id,
            }
        });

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
};



module.exports = {
    addUserDetails,
    getUserDetails,
}