import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

export function TestimonialsCarousel({ slides }: { slides: ReactNode[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(slides.length);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCurrent(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi} opts={{ align: "start", loop: true }} aria-label="Depoimentos dos clientes" aria-roledescription="carrossel" className="testimonials-carousel mx-auto w-full max-w-5xl">
      <CarouselContent className="items-start">
        {slides.map((slide, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3" aria-label={`Conversa ${index + 1} de ${slides.length}`}>
            {slide}
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" size="icon" aria-label="Conversa anterior" title="Conversa anterior" onClick={() => api?.scrollPrev()}><ChevronLeft /></Button>
        <div className="flex items-center gap-1" aria-label="Selecionar conversa">
          {Array.from({ length: count }, (_, index) => (
            <Button key={index} variant="ghost" size="icon" className="h-9 w-7" aria-label={`Exibir conversa ${index + 1}`} aria-current={current === index ? "true" : undefined} onClick={() => api?.scrollTo(index)}>
              <span className={`h-2.5 w-2.5 rounded-full ${current === index ? "bg-primary" : "bg-border"}`} />
            </Button>
          ))}
        </div>
        <Button variant="outline" size="icon" aria-label="Próxima conversa" title="Próxima conversa" onClick={() => api?.scrollNext()}><ChevronRight /></Button>
        <span className="w-full text-center text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">{current + 1} / {count}</span>
      </div>
    </Carousel>
  );
}