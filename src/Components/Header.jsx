import { useState } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import Button from './Button';

const Header = ({ navlinks }) => {
    const [openSidebar, setOpenSidebar] = useState(false);
  return (
    <header className='flex items-center justify-between gap-12 px-6 md:px-16 lg:px-28 pt-12 pb-8 relative'>
        <img src="/images/logo-header.svg" alt="logo" className='w-26 h-full ' />
        
        <div className='w-full hidden lg:flex items-center justify-between'>
            <nav>
                <ul className='flex items-center gap-6'>
                    {navlinks.map(link => (
                        <li key={link.id} className=' text-gray500 font-bold text-sm lg:hover:text-gray900  transition-colors duration-500 ease-in-out'>
                            <a href={link.href}>{link.text}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        
            <div className='space-x-3'>
                <Button text = 'Login' style = 'bg-transparent text-gray500 text-sm' />
                <Button text = 'Sign Up' style='text-white font-medium text-sm' />
            </div>
        </div>
        
        <button 
            type="button" 
            onClick={() => setOpenSidebar(!openSidebar)}
            className='lg:hidden text-4xl border-0 bg-transparent text-gray500'
        >
            {openSidebar ? <LuX />  : <LuMenu />}
        </button>
        
          {/* MOBILE SIDEBAR */}
        <div className={`fixed top-30 left-0 z-50 w-full flex flex-col lg:hidden px-6 md:px-28 transform transition-transform duration-700 ease-in-out ${openSidebar ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className='bg-purple950 text-white rounded-xl py-12 px-8 space-y-8'>
                <nav className='pb-9 border-b border-gray500/40'>
                    <ul className='flex flex-col items-center gap-6'>
                        {navlinks.map(link => (
                            <li key={link.id} className=' font-bold text-lg hover:text-gray400'>
                                <a href={link.href}>{link.text}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            
                <div className='flex flex-col gap-3'>
                    <Button text = 'Login' style = 'bg-transparent text-lg' />
                    <Button text = 'Sign Up' style='text-white font-bold py-3 text-lg' />
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header;