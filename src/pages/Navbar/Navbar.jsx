import './Navbar.css';
import React from 'react';
import { Link } from 'react-router-dom';
import { BsSearch } from "react-icons/bs";
import { BsCart4 } from "react-icons/bs";
import { useCart } from '../../components/Provider';

const Navbar = ({ onSearchChange, searchValue}) => {

    const {cartCount} = useCart();
    
    return (
        <nav>
            <Link to="/" className='home'>ShoppingCart</Link>  
            <div className='search-wrapper'>
                <input
                type="search"
                value={searchValue}
                placeholder='Buscar Produtos'
                onChange={onSearchChange}
                required
                />
                <button className='search-button'><BsSearch /></button>
            </div> 
             
            <Link to="/cart">
            <button className='cart-button'>
                <BsCart4 />
                <span className='cart-status'>{cartCount}</span>
            </button>
            </Link>    
        </nav>
    )
}

export default Navbar;