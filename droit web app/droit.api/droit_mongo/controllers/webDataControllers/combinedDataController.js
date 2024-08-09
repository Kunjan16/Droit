const companyDataModel = require('../../modles/webData/companyDetailModel');
const footerDataModel = require('../../modles/webData/FooterData');
const specializationModel = require('../../modles/webData/SpecializationPageData');
const homePageDataModel = require('../../modles/webData/HomePageDataModel');
const faqDataModel = require('../../modles/webData/faqDataModel');
const reviewDataModel = require('../../modles/webData/reviewDataModel');

exports.getAllData = async (req, res) => {
    try {
        // Rename the variables in the destructuring to avoid conflicts with the model imports
        const [
            footerDataResult,
            companyDataResult,
            specializationResult,
            homePageDataResult,
            faqDataResult,
            reviewDataResult,
        ] = await Promise.all([
            footerDataModel.find(),
            companyDataModel.find(),
            specializationModel.find(),
            homePageDataModel.find(),
            faqDataModel.find(),
            reviewDataModel.find(),
        ]);

        // Use the renamed variables to construct the response
        res.status(200).json({
            footerData: footerDataResult,
            companyData: companyDataResult,
            specialization: specializationResult,
            homePageData: homePageDataResult,
            faqData: faqDataResult,
            reviewData: reviewDataResult,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching data', error: error.message });
    }
};
