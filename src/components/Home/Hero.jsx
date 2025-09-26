import Image from "next/image";
import Link from "next/link";
import HandMockup from "../../../public/assets/images/Mobile Hand.png";
import Apple from "../../../public/assets/images/Black Apple.png";
import PlayStore from "../../../public/assets/images/PlayStore.png";
import Grass from '../../../public/assets/images/Grass.png'
import Highlighter from '../../../public/assets/images/Highlighter.png'


const Hero = () => {
  return (
    <section className="h-[92vh] lg:h-[77vh] xl:h-[80vh] 2xl:h-[95vh] grid grid-cols-1 lg:grid-cols-2 relative ">
      {/* Text Content */}
      <div>
        {/* Title */}
        <div className="pt-20 lg:pt-[90px]">
          <h1 className="md:w-[655px] font-bold text-4xl md:text-5xl lg:text-6xl xl:text-[84px] lg:leading-20 xl:leading-24 pb-4 text-headline">All Your Jobs <br /> One Smart App</h1>
          <p className="lg:w-[495px xl:w-[550px] text-sm lg:text-lg text-description">Built for business owners, employees, and clients streamline job scheduling, service tracking, and team management in one powerful app.</p>

          {/* Grass Image */}
          <Image src={Grass} alt="Grass" className="absolute top-0 md:top-1 lg:top-7 xl:top-8 left-18 md:left-28 lg:left-38 xl:left-62" />

          {/* Highlighter */}
          <Image src={Highlighter} alt="Highlighter" className="absolute top-39 md:top-43 lg:top-58 xl:top-66 left-0 md:left-0 lg:left-5 xl:left-43" />

          {/* Background Highlighter */}
          <div className="absolute h-[630px] w-[560px] bg-[rgba(157,255,153,0.30)] blur-[150px] rounded-full -top-70 -left-120 md:-top-50 xl:-top-40 md:-left-140 rotate-12"></div>
        </div>

        {/* App Store */}
        <div className='flex md:flex-wrap lg:flex-row items-center gap-5 md:gap-5 lg:gap-5 mt-5 md:mt-10 lg:mt-16'>
          {/* Apple */}
          <Link
            href="https://www.apple.com/app-store/"
            target="_blank"
            className='py-3 flex items-center gap-3.5 border border-[#347C30] rounded-[8px] hover:bg-black hover:text-white'>
            <div className='pl-4'>
              <Image src={Apple} alt="Apple" className="w-[27px] h-[33px]" />
            </div>
            <div>
              <p className='text-[10px]'>Download on the</p>
              <h3 className='font-semibold text-xl pr-3'>App Store</h3>
            </div>
          </Link>

          {/* Google */}
          <Link
            href="https://play.google.com/store/apps"
            target="_blank"
            className='py-3 flex items-center gap-3.5 border border-[#347C30] rounded-[8px] hover:bg-black hover:text-white'>
            <div className='pl-4'>
              <Image src={PlayStore} alt="Apple" className="w-[27px] h-[33px]" />
            </div>
            <div>
              <p className='text-[10px]'>Download on the</p>
              <h3 className='font-semibold text-xl pr-3'>Google Play</h3>
            </div>
          </Link>
        </div>
      </div>

      {/* Image */}
      <div>
        <Image src={HandMockup} alt="Hand Mockup" className="md:w-[500px] lg:w-[620px] xl:w-[720px] 2xl:w-[800px] absolute md:-right-15 lg:-right-20 xl:-right-30 2xl:-right-30 top-85 md:top-60 lg:top-0 z-10" />

        {/* White Gradient */}
        <div className="h-32 bg-[linear-gradient(0deg,#FFF_2.88%,rgba(255,255,255,0)_100%)] absolute top-143 md:top-142 lg:top-110 xl:top-133 2xl:top-151 md:left-20 lg:left-80 xl:left-162 2xl:left-180 w-[340px] md:w-[500px] 2xl:w-[720px] z-10"></div>

        {/* Background Highlighter */}
          <div className="h-[200px] md:h-[350px] lg:h-[500px] xl:h-[600px] 2xl:h-[700px] w-[500px] md:w-[500px] lg:w-[600px] xl:w-[637px] bgred-700 bg-[rgba(157,255,153,0.20)] blur-[150px] z-0 rounded-full absolute top-90 md:top-50 lg:-top-15 2xl:-top-30 -right-10 md:right-10 xl:right-0 rotate-80 md:-rotate-20 2xl:-rotate-40"></div>
      </div>
    </section>
  );
};

export default Hero;