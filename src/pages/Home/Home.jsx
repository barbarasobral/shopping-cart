import './Home.css';
import { useCart } from '../../components/Provider';

const Home = ({searchTerm}) => {
    const {addToCart} = useCart();

    const products = [
        {id: 1, img: "iPhone.jpg", nome: "IPhone", descricao: "IPhone 16 Pro-Max Apple (1TB) Titânio-deserto", price: 4600, preceoff: "25%off"},
        {id: 2, img: "notebook.jpg", nome: "Notebook", descricao: "Notebook Lenovo Intel Core i5 Tela HD LCD 15.6...", price: 3400, preceoff: "20%off"},
        {id: 3, img: "pc-gamer.jpg", nome: "Pc Gamer", descricao: "PC Gamer completo Ryzen 5 4600G, 16GB SSD 480GB", price: 3800, preceoff: "20%off"},
        {id: 4, img: "pc.jpg", nome: "Gabinete", descricao: "Gabinete Branco GB1791 4 fans RGB Micro-Atx em vidro temperado", price: 289, preceoff: "15%off"},
        {id: 5, img: "ps5.jpg", nome: "PlayStation 5", descricao: "Sony Console PlayStation 5 Digital Slim Branco 1TB Returnal e Ratchet.....", price: 3200, preceoff: "25%off"},
        {id: 6, img: "tv.jpg", nome: "Smart Tv 55", descricao: "Smart Tv 55 Semp Rk8600 Led 4K UHD HDR Roku Wifi....", price: 4200, preceoff: "30%off"}
    ];

        const filteredProducts = products.filter(product => {
        return product.nome.toLocaleLowerCase().includes(searchTerm.toLowerCase()) || product.descricao.toLowerCase().includes(searchTerm.toLowerCase());   
    });

    return (
        <section>

            {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
                <div className="produtos" key={product.id}>
                    <img src={product.img} alt={product.nome} />
                    <p>{product.descricao}</p>
                    <div className='price'>
                        <h3>R$ {product.price}</h3>
                        <p>{product.preceoff}</p>
                        <div>
                            <button onClick={() => addToCart(product)} className='comprar'>Comprar</button>
                        </div>
                    </div>
                </div>
            ))) : (
            <p className='no-products'>Produto não encontrado.</p>
            )}
        </section>
    )
}

export default Home;