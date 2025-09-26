import Image from 'next/image';
import Logo from '../../../public/assets/images/Footer Logo.png'
import Apple from '../../../public/assets/images/Apple.png'
import PlayStore from '../../../public/assets/images/PlayStore.png'
import Youtube from '../../../public/assets/images/Youtube.png'
import Twitter from '../../../public/assets/images/Twitter.png'
import Facebook from '../../../public/assets/images/Facebook.png'
import Instagram from '../../../public/assets/images/Instagram.png'
import Vector1 from '../../../public/assets/images/Vector 1.png'
import Vector2 from '../../../public/assets/images/Vector 2.png'
import Vector3 from '../../../public/assets/images/Vector 3.png'
import Link from 'next/link';

const Footer = () => {
  return (
    <section className="bg-[#0F3B34] text-white relative overflow-hidden">

      {/* Content */}
      <div className="container mx-auto px-4 md:px-16 lg:px-[80px] xl:px-[40px] flex flex-col gap-14 md:flex-row justify-between xl:items-center pt-[113px] pb-[90px]">
        {/* Logo */}
        <div className=''>
          <Image src={Logo} alt="Logo" className="max-w-[207px]" />
        </div>

        <div className='flex flex-col gap-10 xl:flex-row xl:gap-36 2xl:gap-64'>

          {/* Text */}
          <div>
            <p className='text-[#CFD8D6] max-w-[400px] text-[16px]'>Your all-in-one platform for job scheduling, employee management, and client service built to keep your business running smoothly from anywhere.</p>
          </div>

          {/* App Store */}
          <div className='flex items-center gap-5'>
            {/* Apple */}
            <Link
              href="https://www.apple.com/app-store/"
              target="_blank"
              className='py-3 flex items-center gap-3.5 border border-[#347C30] rounded-[8px] hover:bg-black'>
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
              className='py-3 flex items-center gap-3.5 border border-[#347C30] rounded-[8px] hover:bg-black'>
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
      </div>
      {/* Vector Image 1 */}
      <Image src={Vector1} alt="Logo" className="absolute -top-[10%] md:-top-[16%] -right-[52%] md:-right-[31%] lg:-right-[23%] xl:-right-[16.5%] 2xl:-right-[12%] translate-y-[-50%]  translate-x-[-50%] z-0 w-[420px] opacity-25" />

      {/* Vector Image 2 */}
      <Image src={Vector2} alt="Logo" className="absolute top-[80%] md:top-[72%] lg:top-[70%] xl:top-[67%] 2xl:top-[67%] -right-[80%] md:-right-[45%] lg:-right-[35%] xl:-right-[24%] 2xl:-right-[18%] translate-y-[-50%]  translate-x-[-50%] z-0 w-[320px] opacity-25 rotate-10" />

      {/* Vector Image 3 */}
      <Image src={Vector3} alt="Logo" className="absolute top-[98%] md:top-[100%] lg:top-[100%] xl:top-[97%] 2xl:top-[98%] right-[15%] md:right-[9%] lg:right-[5%] xl:right-[4%] 2xl:right-[3%] translate-y-[-50%] translate-x-[-50%] z-0 w-[320px] opacity-25 rotate-3 xl:rotate-0" />

      {/* Social Icon */}
      <div className='container mx-auto px-4 md:px-16 lg:px-[80px] xl:px-[40px] flex items-center gap-8 absolute top-[82%] md:top-[60%] lg:top-[58%] xl:top-[70%] left-[50%] translate-x-[-50%]'>
        {/* Youtube */}
        <Link href="https://www.youtube.com/">
          <Image src={Youtube} alt="Youtube" />
        </Link>
        {/* Twitter */}
        <Link href="https://twitter.com/">
          <Image src={Twitter} alt="Twitter" />
        </Link>
        {/* Facebook */}
        <Link href="https://www.facebook.com/">
          <Image src={Facebook} alt="Facebook" />
        </Link>
        {/* Instagram */}
        <Link href="https://www.instagram.com/">
          <Image src={Instagram} alt="Instagram" />
        </Link>
      </div>

      {/* Divider */}
      <div className='bg-[#D7DAE0]/20 h-[1px] w-full mt-5 md:mt-0 xl:mt-16'></div>

      {/* Copyright */}
      <div className="container mx-auto px-4 md:px-16 lg:px-[80px] xl:px-[40px] py-3 text-[#E5E5E5]/20">
        <p>© 2021-2025, ScapeSync. All Rights Reserved.</p>
      </div>
    </section>
  );
};

export default Footer;