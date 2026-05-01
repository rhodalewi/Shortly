import StatisticsCard from './StatisticsCard';

const Statistics = () => {
  return (
    <div className='space-y-20 lg:space-y-0'>
        <div className='text-center space-y-4 md:space-y-2'>
            <h2 className='text-[1.75rem] font-bold text-gray900'>Advanced Statistics</h2>
            <p className='text-gray500 md:text-sm/relaxed font-medium md:max-w-md mx-auto'>Track how your links are performing across the web with our advanced statistics dashboard.</p>
        </div>
       
        <div className='relative'>
            <span className='absolute left-1/2 top-0 w-2 h-full -translate-x-1/2 bg-blue400 lg:top-1/2 lg:right-0 lg:w-full lg:h-2 '></span>
            
            <div className='flex flex-col lg:flex-row items-center gap-20 lg:gap-10'>
                <div className='lg:mt-0'>
                    <StatisticsCard 
                        icon='/images/icon-brand-recognition.svg' 
                        title= 'Brand Recognition' 
                        description= "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content."
                    />
                </div>
                
                <div className='lg:mt-20'>
                    <StatisticsCard
                        icon='/images/icon-detailed-records.svg'
                        title= 'Detailed Records'
                        description= "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions."
                    />
                </div>
                
                <div className='lg:mt-40'>
                    <StatisticsCard 
                        icon='/images/icon-fully-customizable.svg'
                        title= 'Fully Customizable'
                        description= "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement."
                    />  
                </div>
            </div>
        </div>
    </div>
  )
}

export default Statistics;