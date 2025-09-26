import Image from "next/image";
import Calender from "../../../../public/assets/images/Calender.svg";
import Tracker from "../../../../public/assets/images/Tracker.svg";
import Curve from "../../../../public/assets/images/Curve.svg";
import Shield from "../../../../public/assets/images/Shield.svg";

const LargeCard = () => {
  return (
    <section className="flex flex-col lg:flex-row justify-center gap-10 lg:gap-0 2xl:gap-5 ">
      {/* Card 1 */}
      <div className="flex flex-col gap-5 ">
        {/* Image */}
        <div>
          <Image src={Calender} alt="Calender" width={43} height={43} />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-1 max-w-[248px]">
          <h3 className="text-headline text-lg font-bold">Easy Service Booking</h3>
          <p className="text-sm text-description">Streamlined booking process for clients with service catalogs and availability.</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border border-[#F4F6F8] mr-9"></div>

      {/* Card 2 */}
      <div className="flex flex-col gap-5 ">
        {/* Image */}
        <div>
          <Image src={Tracker} alt="Tracker" width={43} height={43} />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-1 max-w-[248px]">
          <h3 className="text-headline text-lg font-bold">Real-Time Tracking</h3>
          <p className="text-sm text-description">Monitor job progress, employee hours, and project timelines with live updates.</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border border-[#F4F6F8] mx-9"></div>

      {/* Card 3 */}
      <div className="flex flex-col gap-5 ">
        {/* Image */}
        <div>
          <Image src={Curve} alt="Curve" width={43} height={43} />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-1 max-w-[248px]">
          <h3 className="text-headline text-lg font-bold">Performance Analytics</h3>
          <p className="text-sm text-description">Comprehensive reporting and insights to improve business operations and efficiency.</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border border-[#F4F6F8] mx-9"></div>

      {/* Card 4 */}
      <div className="flex flex-col gap-5 ">
        {/* Image */}
        <div>
          <Image src={Shield} alt="Shield" width={43} height={43} />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-1 max-w-[220px]">
          <h3 className="text-headline text-lg font-bold">Secure & Reliable</h3>
          <p className="text-sm text-description">Enterprise-grade security with 99.9% uptime guarantee and data protection.</p>
        </div>
      </div>

    </section>
  );
};

export default LargeCard;