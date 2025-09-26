import Card from "@/components/Home/Card/Card";
import ClientReview from "@/components/Home/ClientReview";
import Faq from "@/components/Home/Faq";
import Hero from "@/components/Home/Hero";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section>
        <Hero />
      </section>


      {/*  Card Section */}
      <section>
        <Card />
      </section>


      {/* Build For Everyone Section */}
      <section className="py-10 sm:py-16 lg:py-[170px]">

      </section>


      {/* Clients Review Section */}
      <section>

      </section>


      {/* Faq Section */}
      <section>

      </section>
    </>
  );
};

export default Home;
