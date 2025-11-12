function Card(){
    return(
        <div className="card">
        <div className="favorite">
            <img src="/img/heart-unliked.svg" alt="Unliket" />
        </div>
        < img width={133} height={112} src="/img/Sneacers/Nike Blazer.svg.svg" alt="Snekars" />
        <h5>Мужские Кроссовки Nike Blazer Mid Suede</h5>
        <div className="cardButton">
            <div className="buttonBuy">
                <span>Цена:</span>
                <b>12 999 руб.</b>
            </div>
            <button>
                <img width={11} height={11} src="/img/plus.svg.svg" alt="Plus" />
            </button>
        </div>
    </div>
    );
}

export default Card;

