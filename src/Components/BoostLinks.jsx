import Button from './Button';

const BoostLinks = () => {
  return (
    <section className='flex flex-col items-center justify-center gap-4 py-20 md:py-15 bg-[url("/images/bg-boost-mobile.svg")] md:bg-[url("/images/bg-boost-desktop.svg")] bg-no-repeat bg-cover bg-center bg-purple950 text-white'>
        <h2 className='font-bold text-2xl lg:text-3xl text-center'>Boost your links today</h2>
        <Button 
            text='Get Started'
            style='text-white md:text-base md:font-medium px-8 py-3'
        />
    </section>
  )
}

export default BoostLinks;