/* eslint-disable react/prop-types */
import { Suspense, lazy } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Sheet } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { IoLogoWhatsapp } from "react-icons/io";
import { Toaster } from "./components/ui/toaster";
import { Footer, Loader, Navbar, SearchBar, Sidebar } from "@/components/elements";
import ScrollToTopButton from "./components/elements/ScrollToTop";
import { useAuth } from "./contexts/AuthContext";

// Lazy load components
const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const DoctorsList = lazy(() => import("@/pages/DoctorsList"));
const DoctorDetails = lazy(() => import("@/pages/DoctorDetails"));
const Specialties = lazy(() => import("@/pages/Specialties"));
const SpecialtiesDetails = lazy(() => import("@/pages/SpecialtiesDetails"));
const Resource = lazy(() => import("@/pages/Resource"));
const ResourceDetails = lazy(() => import("@/pages/ResourceDetails"));
const Testinomials = lazy(() => import("@/pages/Testinomials"));
const Profile = lazy(() => import("@/pages/Profile"));
const Error = lazy(() => import("@/pages/Error"));

const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const AddBlog = lazy(() => import("./pages/admin/AddBlog"));
const AddDoctors = lazy(() => import("./pages/admin/AddDoctors"));

const Carousel = lazy(() => import("./components/quickcheckin/Carousel"));
const FinalScreen = lazy(() => import("./components/quickcheckin/FinalScreen"));

const SignUp = lazy(() => import("./components/signup/SignUp"));
const OTP = lazy(() => import("./components/signup/OtpScreen"));
const SignUpSuccess = lazy(() => import("./components/signup/SignUpSccess"));
const Login = lazy(() => import("./components/signup/LoginScreen"));
const RequestResetPassword = lazy(() => import("./components/signup/RequestResetPasswordScreen"));
const ChangePasswordScreen = lazy(() => import("./components/signup/ChangePasswordScreen"));
const UserDetails = lazy(() => import("./components/signup/UserDetails"));
const GoogelLoginCheck = lazy(() => import("./components/signup/GoogleLoding"));
const GoogelLoginCheckSignUp = lazy(() => import("./components/signup/GoogleLodingForSignUp"));

// Fallback components
const LoadingFallback = () => <Loader />;

const Layout = ({ children }) => {
	const location = useLocation();
	const { isOpen, setIsOpen } = useAuth();
	const excludedRoutes = [
		"/carousel",
		"/form-submitted",
		"/sign-up",
		"/otp-verify",
		"/login-success",
		"/login",
		"/logIn",
		"/forget-password",
		"/reset-password",
		"/user-details",
		"/google-check",
		"/google-check-signup",
		"/error/404",
		"/profile",
	];

	const shouldExcludeLayout = excludedRoutes.includes(location.pathname);

	if (shouldExcludeLayout) {
		return <div className="w-full bg-[#3d425b] mx-auto overflow-hidden">{children}</div>;
	}

	return (
		<div className="w-full wrapper mx-auto overflow-hidden">
			<Navbar />
			<SearchBar />
			<div className="w-full px-5 md:px-10">
				<Separator className="my-4 md:my-0 w-full bg-[#00000063] h-[1px] mx-auto" />
			</div>
			<Sidebar />
			{isOpen && (
				<div onClick={() => setIsOpen(false)} className="fixed top-0 left-0 opacity-45 z-40 cursor-pointer w-full h-full  bg-black "></div>
			)}
			{children}
			<Footer />

			<aside
				className="h-16 w-16 cursor-pointer flex items-center justify-center rounded-full fixed z-50 bottom-5 right-5 bg-[#128c7e]"
				onClick={() => {
					window.open("https://wa.me/+919880891675?text=Hii", "_blank");
				}}
			>
				<IoLogoWhatsapp className="text-[32px] sensation-bold text-white" />
			</aside>
			<Toaster />
			<ScrollToTopButton />
		</div>
	);
};

function App() {
	return (
		<Sheet>
			<Layout>
				<Suspense fallback={<LoadingFallback />}>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/contact" element={<Contact />} />
						<Route path="/doctors" element={<DoctorsList />} />
						<Route path="/doctor/:id" element={<DoctorDetails />} />
						<Route path="/specialities" element={<Specialties />} />
						<Route path="/specialties/:service" element={<SpecialtiesDetails />} />
						<Route path="/resource" element={<Resource />} />
						<Route path="/resource/:id" element={<ResourceDetails />} />
						<Route path="/testinomials" element={<Testinomials />} />
						<Route path="/profile" element={<Profile />} />

						{/* vibhu routes start */}
						<Route path="/carousel" element={<Carousel />} />
						<Route path="/form-submitted" element={<FinalScreen />} />
						<Route path="/sign-up" element={<SignUp />} />
						<Route path="/otp-verify" element={<OTP />} />
						<Route path="/login-success" element={<SignUpSuccess />} />
						<Route path="/login" element={<Login />} />
						<Route path="/forget-password" element={<RequestResetPassword />} />
						<Route path="/reset-password" element={<ChangePasswordScreen />} />
						<Route path="/user-details" element={<UserDetails />} />
						<Route path="/google-check" element={<GoogelLoginCheck />} />
						<Route path="/google-check-signup" element={<GoogelLoginCheckSignUp />} />
						{/* vibhu routes ends  */}
						<Route path="/admin" element={<AdminLayout />}>
							<Route path="home/data/update" element={<AddBlog />} />
							<Route path="blog/new" element={<AddBlog />} />
							<Route path="doctor/new" element={<AddDoctors />} />
						</Route>

						<Route path="/error/404" element={<Error />} />
						<Route path="*" element={<Navigate to="/error/404" />} />
					</Routes>
				</Suspense>
				<Toaster />
			</Layout>
		</Sheet>
	);
}

export default App;
