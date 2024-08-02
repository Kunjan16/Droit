import { useAuth0 } from "@auth0/auth0-react";
import { useLocation, useNavigate } from "react-router-dom";
import { logOutUser } from "../../services/loginService";

export default function SignUpSuccess() {
  const { user, isAuthenticated, isLoading, logout } = useAuth0();
  const location = useLocation();
  const { isGoogleLogin } = location.state || {};
  const navigate = useNavigate();
  if(isGoogleLogin){if (isLoading) {
    return <div>Loading...</div>;
  }}

  if (!isAuthenticated && isGoogleLogin) {
    return <div>User is not authenticated</div>;
  }

  const handleGoogleLogout = async () => {
    console.log(isGoogleLogin);
    if (isGoogleLogin) { await logout(); navigate('/logIn'); }
    else {
      await logOutUser();
      navigate('/logIn');
    }
  }

  return (
    <div className='relative max-w-md w-full wrapper mx-auto overflow-hidden bg-[#3D425B]'>
      <img src="src/assets/images/logo.png" alt="Logo" className='w-[125px] h-[30.09px] mt-[49px] mr-[21px] ml-[30px]' />
      <img src="src/assets/images/Vector.png" alt="Vector" className='absolute top-0 right-0' />
      <img src="src/assets/images/light-blue-circle.png" alt="Light Blue Circle" className='absolute bottom-0 left-0' />
      <h3 className="text-white mt-[100px]">{isGoogleLogin ? user.email : <></>}</h3>
      <div className="p-16">
        <div className="w-[179px] h-[45px] pl-[23px] pr-4 pt-[13px] pb-3 bg-[#060606] rounded-[29px] justify-end items-center inline-flex">
          <div className="justify-start items-center gap-3 inline-flex">
            <img src="src/assets/images/check.png" className="w-5 h-5 relative" />
            <div className="text-white text-xs font-bold font-['Poppins'] capitalize leading-[9.19px]">Log in successful</div>
          </div>
        </div>
      </div>
      <button onClick={handleGoogleLogout} className="w-[335px] h-[49px] mt-[225px] mb-[27px] mx-[30px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl relative z-40 text-white text-xl font-bold font-urbanist text-center pt-[10px]">LogOut</button>
      <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />
    </div>
  );
}
