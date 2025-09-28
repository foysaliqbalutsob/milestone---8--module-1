import { Menu} from 'lucide-react';
import React, { useState } from 'react';
import { X } from 'lucide-react';

const urls = [
  {
    id: 1,
    name: "Home",
    path: "/home"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Contact",
    path: "/contact"
  },
  {
    id: 5,
    name: "Blog",
    path: "/blog"
  }
];


const NavBar = () => {
    const [open ,setOpen] = useState(false);
    const links =  urls.map(route => <li className=' list-none ' ><a href={route.urls}>{route.name}</a></li>)


    return (
       <header className='navbar bg-base-200  py-5 flex border'>
        <nav className='flex justify-between border'>

            <span onClick={() => setOpen(!open)} className='md:hidden lg:hidden sm:block'>
                { open ? <X /> : <Menu />}
                
            </span>
            <ul className= {`md:hidden lg:hidden absolute duration:1000 bg-amber-300 top-8 left-0  text-center duration-500 ${open ? 'left-0 top-30' : 'left-[-100%]' } `}>
              {links}
            </ul>
            
                <h3 className='block '>MyNavbar</h3>
       <ul className='hidden md:flex lg:flex border lg:justify-between'>
            
        {
          urls.map(route => <li className=' list-none flex justify-between' ><a href={route.path}>{route.name}</a></li>)

        }
       </ul>
        <button className='btn'>Sign In</button>







            

        </nav>

       </header>
    );
};

export default NavBar;