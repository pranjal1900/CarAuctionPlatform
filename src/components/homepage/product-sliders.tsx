import Container from "../ui/container";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductSlide from "./product-slide";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import Image from "next/image";

const ProductSliders = ({ auctions }: { auctions?: any[] }) => {
  const displayAuctions = auctions || [];
  return (
    <section className="pt-6 md:pt-24">
      <Container>
        <h1 className="text-navyblue ml-10 mb-10 text-xl md:text-2xl font-neulis font-bold">
          SOME OF OUR AUCTIONS
        </h1>
        <div className="">
          <Carousel
            opts={{
              align: "start",
              
            }}
            className="w-full max-w-full"
          >
            <CarouselContent className="gap-x-5 px-4 lg:px-10 justify-center">
              {displayAuctions.map((auction, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3 flex justify-center w-full"
                >
                  <ProductSlide {...auction} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              variant={"default"}
              className="rounded-sm bg-primaryred hover:bg-primaryred/60 h-12 w-12"
            />
            <CarouselNext
              variant={"default"}
              className="rounded-sm bg-primaryred hover:bg-primaryred/60 h-12 w-12"
            />
          </Carousel>
        </div>
      </Container>
    </section>
  );
};

export default ProductSliders;
