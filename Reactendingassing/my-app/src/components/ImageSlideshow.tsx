import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const placeholderImages = [
  "https://via.placeholder.com/400x250?text=Image+1",
  "https://via.placeholder.com/400x250?text=Image+2",
  "https://via.placeholder.com/400x250?text=Image+3",
];

export default function ImageSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % placeholderImages.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + placeholderImages.length) % placeholderImages.length);
  };

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardContent className="pt-6">
        <img
          src={placeholderImages[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full rounded-md mb-4"
        />
        <div className="flex justify-between">
          <Button onClick={prev}>Previous</Button>
          <Button onClick={next}>Next</Button>
        </div>
        <p className="text-center mt-2 text-sm text-muted-foreground">
          {currentIndex + 1} / {placeholderImages.length}
        </p>
      </CardContent>
    </Card>
  );
}