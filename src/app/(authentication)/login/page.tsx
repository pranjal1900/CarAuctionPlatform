import LoginUserAuthForm from "@/components/login/login-user-authform";
import RightContentLogin from "@/components/login/right-content-login";

const Page = () => {
  return (
    <div className="lg:h-full min-h-screen 2xl:h-screen flex flex-col lg:flex-row justify-between relative px-6 lg:px-0">
      <LoginUserAuthForm />
      <RightContentLogin />

      <div className="absolute inset-x-0 bottom-0 pb-4 hidden lg:block">
        <p className=" text-[#FF003D] text-center font-roboto text-lg">
          Enkleste måten for{" "}
          <span className=" text-[#FFFFFF]">salg & kjøp av bil</span>
        </p>
      </div>
    </div>
  );
};

export default Page;
