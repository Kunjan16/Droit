function generateOtp() {
    const otp = Math.floor(1000 + Math.random() * 9000);
    console.log(otp); // Debugging log
    return otp;
}

module.exports = {
    generateOtp,
};
