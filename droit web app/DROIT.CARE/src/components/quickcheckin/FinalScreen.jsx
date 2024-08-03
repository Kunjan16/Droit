export default function FinalScreen() {
    return (
        <>
        <div className='relative max-w-md w-full wrapper mx-auto overflow-hidden bg-[#3D425B]'>
                <img src="src/assets/images/logo.png" alt="Logo" className='w-[125px] h-[30.09px] mt-[49px] mr-[21px] ml-[30px]' />
                <img src="src/assets/images/Vector.png" alt="Vector" className='absolute top-0 right-0' />
                <img src="src/assets/images/light-blue-circle.png" alt="Light Blue Circle" className='absolute bottom-0 left-0' />
                
            <div className='relative max-w-md w-full wrapper mx-auto overflow-hidden bg-[#3D425B] place-items-center'>
                <img src="src/assets/images/Vector.png" alt="" className='absolute top-0 right-0' />
                <img src="src/assets/images/light-blue-circle.png" alt="" className='absolute bottom-0 left-0' />
                <img src="src/assets/images/final-submit.png" alt="" className="mt-[185px] mx-[73px] w-[229.91px] h-[206px] mb-[31px]" />
                <div className="w-[335px] mx-[20px] text-center text-cyan-300 text-[32px] font-bold font-['Sansation'] leading-9">Thank You!</div>
                <div className="w-[335px] mx-[20px] text-center text-zinc-100 text-lg font-semibold font-['Urbanist'] leading-snug">Your Information Has Been Submitted. Our team will review your details and get back to you shortly with next steps.</div>
                <button className="w-[335px] h-[49px] mt-[218px] mb-[27px] bg-gradient-to-r from-cyan-300 to-sky-700 rounded-3xl">Back To Home</button>
            </div>
        </div>
        <div className="w-[305px] h-[305px] bg-cyan-300/opacity-20 rounded-full blur-[100px] absolute bottom-0 right-0" />    
        </>
    )
}