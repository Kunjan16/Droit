import React from "react";
import ReactDOM from "react-dom/client";
import "./globals.css";
import App from "./App";
import { Auth0Provider } from "@auth0/auth0-react";
import { AuthProvider } from "./contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<BrowserRouter>
			<AuthProvider>
				<Auth0Provider
					domain="droit-care.us.auth0.com"
					clientId="vJ5xreb84RsqfOTOzBQ9jF77Rtabo6q5"
					authorizationParams={{
						redirect_uri: window.location.origin,
						connection: "google-oauth2", // This will directly show the Google login screen
						scope: "openid email profile",
					}}
				>
					<App />
				</Auth0Provider>
			</AuthProvider>
		</BrowserRouter>
	</React.StrictMode>
);
