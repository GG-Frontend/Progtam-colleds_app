import Card from './components/Card';
import Header from './components/Header';
import Drawer from './components/Drawer';

const arr = [
  {name: 'Мужские Кроссовки Nike Blazer Mid Suede', price: 12999},
];

function App() {
  return (
    <div className="wrapper">
      
      <Drawer/>
      <Header/>

      <div className="content">
        <div className="osnov_search">
          <h1>Все кроссовки</h1>
          <div className="search_block">
            <img src="/img/search.svg" alt="Search" />
            <input placeholder="Поиск..." />
          </div>
        </div>
        
        <div className="Snekars">
          <Card/>
          {/* {arr.map((obj) => (<Card/>))} */}
        <div className="card">
            <div className="favorite">
              <img src="/img/heart-unliked.svg" alt="Unliket" />
            </div>
            < img width={133} height={112} src="/img/Sneacers/Nike Kyrie.svg.jpg" alt="Snekars" />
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
          <div className="card">
            <div className="favorite">
              <img src="/img/heart-unliked.svg" alt="Unliket" />
            </div>
            < img width={133} height={112} src="/img/Sneacers/Nile Mid.svg.jpg" alt="Snekars" />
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
          <div className="card">
            <div className="favorite">
              <img src="/img/heart-unliked.svg" alt="Unliket" />
            </div>
            <img width={133} height={112} src="/img/Sneacers/NIle.Air.Max.svg.svg" alt="Sneakers"/>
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
        </div>
      </div>
      
      
    </div>
  );
}

export default App;
