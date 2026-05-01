const StatisticsCard = ({icon, title, description}) => {
  return (
    <div className='bg-white z-10 relative px-6 py-10 rounded-lg flex flex-col items-center lg:items-start'>
        <div className='absolute -top-10 left-1/2 lg:left-6 -translate-x-1/2 lg:translate-x-0 p-5 lg:p-4 rounded-full bg-purple950'>
            <img src={icon} alt="image" className='object-contain block w-full h-full' />
        </div>
        
        <h3 className='mt-8 text-2xl lg:text-lg font-bold mb-4 lg:mb-3 text-center lg:text-start'> {title} </h3>
        <p className='text-center lg:text-start lg:text-sm leading-relaxed text-gray500 font-medium'> {description} </p>
    </div>
  )
}

export default StatisticsCard;