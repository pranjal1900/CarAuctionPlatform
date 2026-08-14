"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const AfterLoginn = () => {
  const router = useRouter();

  const name =
    typeof window !== "undefined" ? localStorage.getItem("name") : "";

  const handleSeller = (): void => {
    if (typeof window !== "undefined") {
      localStorage.setItem("role", "seller");
    }
    router.push("/dashboard/my-auctions");
  };

  const handleBuyer = (): void => {
    localStorage.setItem("role", "buyer");
    router.push("/dashboard/active-auctions");
  };

  return (
    <section>
      <div className="flex justify-between h-screen">
        <div className="w-1/2 relative h-full">
          <div className="mt-7 pl-36 fixed">
            <Image src={"/logo.png"} alt="Logo" width={400} height={57} />
            <h3 className="font-neulis text-2xl font-semibold text-navyblue mt-10 ml-10">
              Welcome, ({name})
            </h3>
          </div>
          <h3 className="text-black font-neulis font-semibold mr-4 absolute right-0 top-1/2 bottom-1/2 text-4xl">
            WHAT WOULD YOU{" "}
          </h3>
          <div className="flex flex-col justify-center items-center gap-y-4 h-full">
            <Image
              src={"/selge.png"}
              alt="Sell"
              width={294}
              height={300}
              className="2xl:w-[294px] 2xl:h-[300px] lg:w-[150px] lg:h-[170px] cursor-pointer"
              onClick={handleSeller}
            />
            <h3
              className="font-bold font-roboto xl:text-3xl lg:text-xl 2xl:text-5xl"
              onClick={handleSeller}
            >
              SELL
            </h3>
          </div>
        </div>
        <div className="w-1/2 bg-[#06063E] h-full relative">
          <h1 className="font-neulis text-white text-4xl ml-4 font-semibold mr-4 absolute left-0 top-1/2 bottom-1/2">
            LIKE TO DO?{" "}
          </h1>
          <div className="flex flex-col justify-center items-center gap-y-4 h-full">
            <Image
              src={"/kjope.png"}
              alt="Buy"
              width={294}
              height={300}
              className="2xl:w-[294px] 2xl:h-[300px] lg:w-[150px] lg:h-[170px] cursor-pointer"
              onClick={handleBuyer}
            />
            <h3
              onClick={handleBuyer}
              className="xl:text-3xl lg:text-xl 2xl:text-5xl font-bold font-roboto text-white"
            >
              BUY
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AfterLoginn;
