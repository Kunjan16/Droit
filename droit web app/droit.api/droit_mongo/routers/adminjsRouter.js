import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import { Database, Resource } from '@adminjs/mongoose';
import bcrypt from 'bcryptjs';
import User from '../modles/userDataModel.js';
import HealthForm from '../modles/healthFormModel.js';
import UserDetails from '../modles/userDetails.js';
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
AdminJS.registerAdapter({ Database, Resource });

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
      options: {},
    },
    {
      resource: UserQuery,
      options: {},
    },
    {
      resource: ArticleModel,
      options: {},
    },
    {
      resource: BlogsModel,
      options: {},
    },
    {
      resource: CompanyModel,
      options: {},
    },
    {
      resource: DoctorModel,
      options: {},
    },
    {
      resource: FaqModel,
      options: {},
    },
    {
      resource: FooterModel,
      options: {},
    },
    {
      resource: HomeModel,
      options: {},
    },
    {
      resource: MenuModel,
      options: {},
    },
    {
      resource: NewsModel,
      options: {},
    },
    {
      resource: NurseModel,
      options: {},
    },
    {
      resource: ReviewsModel,
      options: {},
    },
    {
      resource: SpecializationModel,
      options: {},
    },
    {
      resource: TestimonialModel,
      options: {},
    },
  ],
  rootPath: '/admin',
  branding: {
    companyName: 'Droit',
    softwareBrothers: false, // Optionally hide AdminJS logo
  },

}

);

const ADMIN = {
  email: 'droitlogin@gmail.com',
  password: 'droit@123', // replace with your secure password
};



// Build the router without authentication
// const adminJsRouter = AdminJSExpress.buildAuthenticatedRouter(adminJs, {
//   authenticate: async (email, password) => {
//     console.log(password);

//     if (email === ADMIN.email && password == ADMIN.password) {
//       return ADMIN;
//     }
//     return null;
//   },
//   cookiePassword: 'droit@123',
//   cookieName: 'droitAdmin',
//   cookieSecure: false,
//   cookieDomain: 'droit.care',

// },
//   null,
//   {
//     resave: false,
//     saveUninitialized: false,
//   }
// );

const adminJsRouter = AdminJSExpress.buildRouter(adminJs);

export {adminJs,adminJsRouter};
