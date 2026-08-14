import Image from "next/image";
import { Button } from "../ui/button";
import Container from "../ui/container";

const ContactUs = () => {
  return (
    <section>
      <Container className="flex flex-col justify-center">
        <div className="text-center">
          <Button className="text-base sm:text-lg md:text-xl lg:text-2xl bg-[#4A4458] border rounded-full md:px-20 lg:py-7 my-10 h-auto inline-block">
            Create a free account to get started
          </Button>
        </div>

        <div
          className="bg-slate-100 rounded-lg p-8 mt-10 md:max-w-[90%] mx-auto space-y-6 text-black font-roboto md:px-20"
          style={{
            background: "url('Rectangle 9.png') no-repeat center",
          }}
        >
          <div className="">
            <h1 className="text-[#06063E] text-center font-semibold text-xl md:text-2xl mt-4 mb-8">
              Contact Us
            </h1>
            <p className="text-[#292929] text-sm md:text-base text-center font-roboto max-w-xl mx-auto">
              Our experts are happy to help you with questions about car sales and other matters regarding our services.
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-center gap-x-20">
            <div className="">
              <div className="border-2 bg-white border-[#F2EFFF] rounded-2xl p-4  drop-shadow-md shadow-[#020278] flex items-center justify-center">
                <Image
                  src={"/Anne.png"}
                  alt="Anne"
                  width={325}
                  height={325}
                  className="md:h-[325px] md:w-[325px] w-[150px] h-[150px]"
                />
              </div>
              <p className="text-[#FF003D] text-center font-semibold text-xl md:text-3xl">
                Anne
              </p>
            </div>
            <div className="mt-5 lg:mt-0">
              <div className="border-2 border-[#F2EFFF] bg-white rounded-2xl p-4 drop-shadow-md shadow-[#020278] flex items-center justify-center">
                <Image
                  src={"/paul.png"}
                  alt="Paul"
                  width={325}
                  height={325}
                  className="md:h-[325px] md:w-[325px] w-[150px] h-[150px]"
                />
              </div>
              <p className="text-[#FF003D] text-center font-semibold text-xl md:text-3xl">
                Paul
              </p>
            </div>
          </div>
          <div className="text-black mt-32 text-center space-y-1 font-roboto text-sm md:text-base">
            <p>You can reach us by phone on weekdays between</p>
            <p>9:00 AM and 6:00 PM</p>
            <p>Phone: +1 (800) 000-0000</p>
            <p>Email: support@carauction.com</p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactUs;
