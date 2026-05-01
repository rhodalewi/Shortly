import { useState } from 'react';
import Button from './Button';
import Statistics from './Statistics';
import UserShortenedUrl from './UserShortenedUrl';
import ShortenedUrlCard from './ShortenedUrlCard';

const ShortenInput = () => {
    const [userInput, setUserInput] = useState("");
    const { shortenLinkURL, loading, error, shortenedUrl, copyLinkToClipboard, deleteLink } = UserShortenedUrl();

    const handleSubmit = (e) => {
        e.preventDefault();

        shortenLinkURL(userInput);
        setUserInput("");
    };

  return (
    <section className='pb-20 px-6 md:px-16 lg:px-28 bg-gray400/25'>
        <div className='-translate-y-23 md:-translate-y-18'>
            <form 
                onSubmit={handleSubmit}
                className='p-8 md:p-10 lg:p-12 w-full mx-auto rounded-xl bg-[url("/images/bg-shorten-mobile.svg")] md:bg-[url("/images/bg-shorten-desktop.svg")] bg-no-repeat bg-cover bg-[position:40%_16%] bg-purple950'
            >
                <div className='flex flex-col md:flex-row gap-4 '>
                    <div className='flex flex-col w-full gap-2 relative'>
                        <input 
                            type="text" 
                            placeholder='Shorten a link here...' 
                            value={userInput.trim()}
                            onChange={(e) => setUserInput(e.target.value)}
                            className={`bg-white py-3.5 md:py-3 rounded-md pl-4 flex-1 ring-2 outline-0  ${error ? 'ring-red400 placeholder:text-red400/50' : ""}`} 
                        />
                        
                        {error && <p className='text-red400 text-sm lg:hidden'> {error} </p>}
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className='text-white bg-blue400 rounded-md py-3 text-lg md:text-base md:px-8 font-medium cursor-pointer border-none lg:whitespace-nowrap'
                    >
                        {loading ? "Shortening..." : "Shorten it!"}
                    </button>
                </div>
                
                {error && <p className='text-red400 text-sm mt-2 hidden lg:block absolute'> {error} </p>}              
            </form>
        
            {/* SHOW PREVIOUSLY SHOTENED LINK */}
            <ShortenedUrlCard
                shortenedUrl={shortenedUrl}
                copyLinkToClipboard={copyLinkToClipboard}
                deleteLink={deleteLink}
            />
          </div>
          
        <>
            <Statistics />
        </>
    </section>
  )
}

export default ShortenInput;