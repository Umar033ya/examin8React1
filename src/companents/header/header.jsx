import React from 'react'
import './header.css'
import logo from '../../../public/Logo.png'

function Header() {
  return (
    <div>
      <header>
        <nav>
          <img src={logo} alt="" />
          <ul className='nav--middle'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Sign Up</a></li>
          </ul>
          <ul className='nav--end'>
            <li><input placeholder='What are you looking?' type="search" /></li>
            <li><i class="fa-regular fa-heart"></i></li>
            <li><i class="fa-regular fa-cart-shopping"></i></li>
            <li><i class="fa-regular fa-user"></i></li>
          </ul>
        </nav>
      </header>
    </div>
  )
}

export default Header