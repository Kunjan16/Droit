import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import { Database, Resource } from '@adminjs/mongoose'; // Import named exports
import bcrypt from 'bcryptjs';
import User from '../modles/userDataModel.js'; // Ensure the path is correct
import HealthForm from '../modles/healthFormModel.js'; // Ensure this path is correct
import UserDetails from '../modles/userDetails.js'; // Add UserDetails model
import UserQuery from '../modles/userQueryModel.js';
import ArticleModel from '../modles/webData/articlesDataModel.js';
import BlogsModel from '../modles/webData/blogsDataModel.js';
import CompanyModel from '../modles/webData/companyDetailModel.js';
import DoctorModel from '../modles/webData/doctorModel.js';
import FaqModel from '../modles/webData/faqDataModel.js';
import FooterModel from '../modles/webData/FooterData.js';
import HomeModel from '../modles/webData/HomePageDataModel.js';
import MenuModel from '../modles/webData/menuDataModel.js';
import NewsModel from '../modles/webData/newsDataModel.js';
import NurseModel from '../modles/webData/nurseDataModel.js';
import ReviewsModel from '../modles/webData/reviewDataModel.js';
import SpecializationModel from '../modles/webData/SpecializationPageData.js';
import TestimonialModel from '../modles/webData/testamonialsDataModel.js';

// Register the Mongoose adapter for AdminJS
AdminJS.registerAdapter({
  Database,
  Resource,
});

// Create AdminJS instance
const adminJs = new AdminJS({
  resources: [
    {
      resource: User,
      options: {
        properties: {
          password: { isVisible: false }, // Hide password field by default
        },
        actions: {
          new: {
            before: async (request) => {
              if (request.payload.password) {
                // Hash the password before saving it to the database
                request.payload.password = await bcrypt.hash(request.payload.password, 10);
              }
              return request;
            },
          },
          edit: {
            before: async (request) => {
              if (request.payload.password) {
                // Hash the password if it is updated
                request.payload.password = await bcrypt.hash(request.payload.password, 10);
              }
              return request;
            },
          },
        },
      },
    },
    {
      resource: HealthForm,
      options: {
        properties: {
          medical_history: { type: 'mixed' }, // Example: Adjust based on your schema
        },
      },
    },
    {
      resource: UserDetails, // Add UserDetails to AdminJS
      options: {
        properties: {},
      },
    },
    {
      resource: UserQuery,
      options: {
        properties: {},
      },
    },
    {
      resource: ArticleModel,
      options: {
        properties: {},
      },
    },
    {
      resource: BlogsModel,
      options: {
        properties: {},
      },
    },
    {
      resource: CompanyModel,
      options: {
        properties: {},
      },
    },
    {
      resource: DoctorModel,
      options: {
        properties: {},
      },
    },
    {
      resource: FaqModel,
      options: {
        properties: {},
      },
    },
    {
      resource: FooterModel,
      options: {
        properties: {},
      },
    },
    {
      resource: HomeModel,
      options: {
        properties: {},
      },
    },
    {
      resource: MenuModel,
      options: {
        properties: {},
      },
    },
    {
      resource: NewsModel,
      options: {
        properties: {},
      },
    },
    {
      resource: NurseModel,
      options: {
        properties: {},
      },
    },
    {
      resource: ReviewsModel,
      options: {
        properties: {},
      },
    },
    {
      resource: SpecializationModel,
      options: {
        properties: {},
      },
    },
    {
      resource: TestimonialModel,
      options: {
        properties: {},
      },
    },
  ],
  rootPath: '/admin',
});

// Build the router

const adminJsRouter = AdminJSExpress.buildRouter(adminJs);



// const ADMIN = {
//   email: 'droitlogin@gmail.com', // Your admin email
//   password: 'droit@123', // Your admin password
// };

// // Build the authenticated router
// const adminJsRouter = AdminJSExpress.buildAuthenticatedRouter(adminJs, {
//   authenticate: async (email, password) => {
//     if (email === ADMIN.email && password === ADMIN.password) {
//       return true; // Successful authentication
//     }
//     return null; // Failed authentication
//   },
//   cookiePassword: 'droitTest@123', // Use a strong cookie password
// });

export { adminJsRouter };
