import LargeCard from "./LargeCard";
import SmallCard from "./SmallCard";


const Card = () => {
  return (
    <section>
      {/* Small Device Card Style */}
      <div className="xl:hidden">
        <SmallCard />
      </div>

      {/* Large Device Card Style */}
      <div className="hidden xl:block">
        <LargeCard />
      </div>
    </section>
  );
};

export default Card;
