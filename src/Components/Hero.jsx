import Button from './Button';

const Hero = () => {
  return (
    <section className='relative flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-3 overflow-x-hidden px-6 lg:pl-28 lg:pr-0 pb-32 pt-0 md:pt-10'>
        <div className='flex-1 relative w-[140%] md:w-full'>
            <img src="/images/illustration-working.svg" alt="mockup" className='block object-cover w-full h-full translate-x-[18%] md:translate-x-[15%] lg:translate-x-1/6 ' />
        </div>
        
        <div className='text-center lg:text-start flex-1 md:px-28 lg:px-0 space-y-3.5 lg:space-y-1'>
            <h1 className='text-4xl lg:text-6xl/18 font-bold'>More than just <br /> shorter links</h1>
            <p className='text-gray500 lg:max-w-md mb-6'>Build your brand’s recognition and get detailed insights on how your links are performing.</p>
            <Button text='Get Started' style='text-white px-8 py-2.5 text-lg lg:text-base font-medium' />
        </div>
    </section>
  )
}

export default Hero;