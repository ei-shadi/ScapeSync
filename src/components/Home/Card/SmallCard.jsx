import Image from "next/image";
import Calender from "../../../../public/assets/images/Calender.svg";
import Tracker from "../../../../public/assets/images/Tracker.svg";
import Curve from "../../../../public/assets/images/Curve.svg";
import Shield from "../../../../public/assets/images/Shield.svg";

const Card = () => {
  return (
    <section className="flex flex-wrap justify-center text-center md:text-left">
      {/* Card 1 */}
      <div className="flex flex-col items-center md:items-start gap-5 w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-[#F4F6F8]">
        <Image src={Calender} alt="Calender" width={43} height={43} />
        <div className="flex flex-col gap-1 max-w-[248px]">
          <h3 className="text-headline text-lg font-bold">Easy Service Booking</h3>
          <p className="text-sm text-description">
            Streamlined booking process for clients with service catalogs and availability.
          </p>
        </div>
      </div>

      {/* Card 2 */}
      <div className="flex flex-col items-center md:items-start gap-5 w-full md:w-1/2 p-6 md:pl-20 lg:pl-40 xl:pl-0 border-b md:border-b-0 border-[#F4F6F8]">
        <Image src={Tracker} alt="Tracker" width={43} height={43} />
        <div className="flex flex-col gap-1 max-w-[248px]">
          <h3 className="text-headline text-lg font-bold">Real-Time Tracking</h3>
          <p className="text-sm text-description">
            Monitor job progress, employee hours, and project timelines with live updates.
          </p>
        </div>
      </div>

      {/* Card 3 */}
      <div className="flex flex-col items-center md:items-start gap-5 w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-[#F4F6F8]">
        <Image src={Curve} alt="Curve" width={43} height={43} />
        <div className="flex flex-col gap-1 max-w-[248px]">
          <h3 className="text-headline text-lg font-bold">Performance Analytics</h3>
          <p className="text-sm text-description">
            Comprehensive reporting and insights to improve business operations and efficiency.
          </p>
        </div>
      </div>

      {/* Card 4 */}
      <div className="flex flex-col items-center md:items-start gap-5 w-full md:w-1/2 p-6 md:pl-20 lg:pl-40 xl:pl-0">
        <Image src={Shield} alt="Shield" width={43} height={43} />
        <div className="flex flex-col gap-1 max-w-[220px]">
          <h3 className="text-headline text-lg font-bold">Secure & Reliable</h3>
          <p className="text-sm text-description">
            Enterprise-grade security with 99.9% uptime guarantee and data protection.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Card;
