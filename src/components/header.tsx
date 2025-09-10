import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from './context/theme-provider';
import { Moon, Sun } from 'lucide-react';

const Header = () => {
  const {theme,setTheme} = useTheme();  
  const isDark = theme==="dark";
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur py-2 supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-3">
            <Link>
                <img 
                src={isDark?"/logo...png" :"/logo..png"} 
                alt="PratStorm" 
                className="h-25"/>
            </Link>
            <div>
                <div onClick={()=> setTheme(isDark? "light" : "dark")} 
                    className={`flex items-center justify-center cursor-pointer transition-transform duration-500
                        ${isDark?"rotate-180":"rotate-0"}
                        `}
                    >
                    {isDark? (
                        <Sun className='h-8 w-8 text-yellow-500 rotate-0 transition-all'/>
                    ):(
                        <Moon className='h-8 w-8 text-blue-500 rotate-0 transition-all'/>
                    )}
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header