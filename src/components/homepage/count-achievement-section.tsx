import Image from "next/image";
import Container from "../ui/container";
import Process from "./process";

const CountAchievement = () => {
  return (
    <section className="py-20">
      <Container>
        <div className="max-w-7xl rounded-tl-3xl rounded-br-3xl bg-[#06063E] relative px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-between">
          <div className="text-white space-y-1 py-6 md:py-8 lg:py-10 text-center relative">
            <Image
              src={"/Layer 2.png"}
              alt="Car"
              width={176}
              height={115}
              className="absolute w-[100px] h-[65px] bottom-24 lg:bottom-28 lg:right-20 xl:w-32 xl:h-20 right-6"
            />
            <h3 className="text-2xl md:text-2xl xl:text-[40px]">5,000+</h3>
            <p className="text-lg md:text-xl xl:text-2xl">Cars Sold</p>
          </div>
          <div className="text-white space-y-2 py-4 md:py-8 lg:py-10 text-center">
            <h3 className="text-2xl md:text-2xl xl:text-[40px]">500+</h3>
            <p className="text-lg md:text-xl xl:text-2xl">Registered Buyers</p>
          </div>
          <div className="text-white space-y-2 py-4 md:py-8 lg:py-10 text-center">
            <h3 className="text-2xl md:text-2xl xl:text-[40px]">30,000+</h3>
            <p className="text-lg md:text-xl xl:text-2xl">Incoming Bids</p>
          </div>
          <div className="text-white space-y-2 py-4 md:py-8 lg:py-10 text-center">
            <h3 className="text-2xl md:text-2xl xl:text-[40px]">5,000+</h3>
            <p className="text-lg md:text-xl xl:text-2xl">Happy Sellers</p>
          </div>
        </div>
        <div className="mt-10 md:mt-20 text-center">
          <h1 className="text-[#06063E] text-xl md:text-2xl lg:text-3xl font-medium">
            We help you sell your car!
          </h1>
          <h3 className="text-[#FF003D] md:text-xl lg:text-3xl font-medium mt-4">
            Safe and Simple
          </h3>
          <h3 className="text-base md:text-lg mt-10 uppercase font-semibold">
            <span className="text-[#FF003D]">How does</span>{" "}
            <span className="text-navyblue">CAR AUCTION PLATFORM</span>{" work?"}
          </h3>
        </div>
      </Container>
      <div className="bg-navyblue mt-52">
        <Container className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 xl:grid-cols-4 px-5 gap-y-28 xl:gap-y-0 xl:gap-x-8">
          {[
            {
              id: 1,
              title: "TELL US ABOUT YOUR CAR",
              description:
                "Create your auction easily. Upload photos, add a description and information. Then choose a desired, realistic price for the item and submit the auction for approval.",
              image: "/guy-with-car.svg",
            },
            {
              id: 2,
              title: "WE REVIEW YOUR LISTING",
              description:
                "An auction advisor reviews the listing and may adjust it to help you achieve the highest possible bid. If we need more photos or additional information, we will contact you.",
              image: "/leads-amico.svg",
            },
            {
              id: 3,
              title: "THE AUCTION STARTS",
              description:
                "After approval the auction goes live. You can follow the progress on My Page.",
              image: "/Auction-pana.svg",
            },
            {
              id: 4,
              title: "THE AUCTION ENDS",
              description:
                "When the auction ends you can choose to accept or decline the bid. If accepted, the sale amount is paid to our client account before a delivery certificate is sent to the buyer. We then pay out to the seller.",
              image: "/Vehicle Sale-bro.svg",
            },
          ].map((item) => (
            <Process key={item.id} {...item} />
          ))}
        </Container>
      </div>
    </section>
  );
};

export default CountAchievement;
