import React from 'react';
import './Cart.css';
import { useCart } from '../../components/Provider';
import { Link } from 'react-router-dom';


const Cart = () => {
    const {cartItems} = useCart();

    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <section className='cart-container'>
            <h2>Seu Carrinho de Compras</h2>

            {cartItems.length === 0 ? (
                <p className='empty-cart'>Seu carrinho está vazio</p>
                ) : (
                    <div className='cart-items-list'>
                        {cartItems.map((item) => (
                            <div key={item.id} className='cart-item'>
                                <img src={item.img} alt={item.nome} className='cart-item-img' />
                                <div className='item-details'>
                                    <h3>{item.nome}</h3>
                                    <p>{item.descricao}</p>
                                    <p>Preço unitário: R$ {item.price}</p>
                                    <p>Quantidade: **{item.quantity}**</p>
                                </div>
                            </div>
                        ))}

                        <div className="cart-actions-container">
                            <div className='cart-sumary'>
                                <h3>Total: R$ {totalAmount.toFixed(2)}</h3>
                            </div>
                            <div className="continuar-comprando">
                                <Link to="/">Continuar comprando</Link>
                            </div>
                        </div>
                    </div>
                )
            }
        </section>
    )
}

export default Cart;