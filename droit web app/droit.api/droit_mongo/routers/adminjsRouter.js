import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import { Database, Resource } from '@adminjs/mongoose'; // Import named exports
import bcrypt from 'bcryptjs';
import User from '../modles/userDataModel.js'; // Ensure the path is correct
import HealthForm from '../modles/healthFormModel.js'; // Ensure this path is correct
import UserDetails from '../modles/userDetails.js'; // Add UserDetails model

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
        properties: {
        },
      },
    },
  ],
  rootPath: '/admin',
});

// Build and export the AdminJS router
const adminJsRouter = AdminJSExpress.buildRouter(adminJs);

export { adminJsRouter };
