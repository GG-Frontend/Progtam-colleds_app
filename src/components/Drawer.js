function Drawer(){
    return(
        <div className="overlay">
            <div className="drawer">
                <h2>Корзина <img className="sneakersRemove" src="/img/btn-remov.svg" alt="Remove" /></h2>
                <div className="items">
                    <div className="cartItems">
                        <div className="cartItemImg" style={{backgroundImage: 'url(/img/Sneacers/NIle.Air.Max.svg.svg)'}} ></div>
                        <div className="sneakers_rigt">
                            <p>Мужские Кроссовки Nike Air Max 270</p>
                            <b>12 999 руб.</b>
                        </div>
                        <img className="sneakersRemove" src="/img/btn-remov.svg" alt="Remove" />
                    </div>
                    <div className="cartItems">
                        <div className="cartItemImg" style={{backgroundImage: 'url(/img/Sneacers/NIle.Air.Max.svg.svg)'}} ></div>
                        <div className="sneakers_rigt">
                            <p>Мужские Кроссовки Nike Air Max 270</p>
                            <b>12 999 руб.</b>
                        </div>
                        <img className="sneakersRemove" src="/img/btn-remov.svg" alt="Remove" />
                    </div>
                    <div className="cartItems">
                        <div className="cartItemImg" style={{backgroundImage: 'url(/img/Sneacers/NikeBoss.svg.svg)'}} ></div>
                        <div className="sneakers_rigt">
                            <p>Мужские Кроссовки Nike Air Max 270</p>
                            <b>12 999 руб.</b>
                        </div>
                        <img className="sneakersRemove" src="/img/btn-remov.svg" alt="Remove" />
                    </div>
                </div>
                <div className="cart_total-block">
                    <ul>  
                        <li className="ul_li-left">
                            <span>Итого:</span>
                            <div></div>
                            <b>21 498 руб.</b>
                        </li>
                        <li className="ul_li-right">
                            <span>Налог 5%:</span>
                            <div></div>
                            <b>1074 руб.</b>
                        </li>
                    </ul>
                    <button className="greenButton">Оформить заказ <img src="/img/arrow.svg.svg" alt="Arow"/> </button>
                </div>
            </div>
        </div>
    );
}

export default Drawer;