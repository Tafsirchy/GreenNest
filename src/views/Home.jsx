import React from "react";
import HeroSection from "../Components/HeroSection";
import CategoryShowcase from "../Components/CategoryShowcase";
import IndoorPlants from "../Components/IndoorPlants";
import PlantFinderQuiz from "../Components/PlantFinderQuiz";
import PlantOfTheWeek from "../Components/PlantOfTheWeek";
import PlantExpert from "../Components/PlantExpert";
import PlantCare from "../Components/PlantCare";
import TestimonialsSection from "../Components/TestimonialsSection";
import NewsletterBand from "../Components/NewsletterBand";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <CategoryShowcase />
      <IndoorPlants />
      <PlantFinderQuiz />
      <PlantOfTheWeek />
      <PlantExpert />
      <PlantCare />
      <TestimonialsSection />
      <NewsletterBand />
    </div>
  );
};

export default Home;
