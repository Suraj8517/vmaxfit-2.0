import Card from "./parts/Card.jsx";
import Metrics from "./parts/Metrics.jsx";
import Pillars from "./parts/Pillars.jsx";
import Timer from "./parts/Timer.jsx";
import momBg from "../../../../assets/images/FeatureSection/motherbg.webp";
import family from "../../../../assets/images/FeatureSection/fam-friendly.webp";
import plate from "../../../../assets/images/FeatureSection/nutrition-plate.webp";

export default function FeatureSection() {
  return (
    <section className="px-4 py-12 md:py-24">
      <h2 className="mb-8 text-center text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink md:mb-10 md:text-6xl">
        Wellness that works for you.
        <br />
        And your family.
      </h2>

      <div className="mx-auto grid max-w-[77rem] gap-4 lg:grid-cols-2 lg:gap-5">
        <Card wide bg={momBg} focus="bg-[position:75%_bottom]" title="Tailored Fitness for Moms" text="Programs specifically designed for prenatal, postnatal, and busy moms to meet your body’s unique needs and challenges." />
        <Card title="Holistic Wellness" text="A complete approach that combines fitness, nutrition, mental health, and emotional well-being.">
          <Pillars />
        </Card>
        <Card title="Flexible Schedules" text="Workout plans that fit into your life, offering online sessions you can do during naptime or after bedtime.">
          <Timer />
        </Card>
        <Card wide title="Expert Trainers" text="Certified professionals specialising in women’s health, offering personalised guidance throughout every stage of motherhood.">
          <Metrics top="128" bottom="45" unit="MIN" />
        </Card>
        <Card bg={family} title="Family-Friendly Approach" text="Fitness options that let you work out with your kids or focus on family wellness together." />
        <Card corner={plate} title="Custom Nutrition Plans" text="Meal plans created to meet your post-pregnancy nutrition needs, helping you stay energised and balanced.">
          <div className="h-48 md:h-64 lg:h-72" />
        </Card>
      </div>
    </section>
  );
}
