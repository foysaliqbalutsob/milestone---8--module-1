import React from 'react';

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
    return (
       <header>
        <nav className='flex gap-10'>
        {
            urls.map(route => <li className='mr-10 list-none ' ><a href={route.urls}>{route.name}</a></li>)
        }







            {/* <ul className='flex '>
                <li className='mr-10 ' ><a href="#">Home</a></li>
                <li className='mr-10 ' ><a href="#">About</a></li>
                <li className='mr-10 ' ><a href="#">Services</a></li>
                <li className='mr-10 ' ><a href="#">Contact</a></li>
            </ul> */}

        </nav>

       </header>
    );
};

export default NavBar;