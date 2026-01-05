import { useState } from 'react';
import './Card.css';
function Card({ title, price, onBuy, onSell }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [quantiTY, setQuantity] = useState(0);

  const buyItem = () => {
    setQuantity(quantiTY + 1);
    onBuy(price);
  }
  const sellItem = () => {
        if (quantiTY > 0) {
        setQuantity(quantiTY - 1);
        onSell(price);
        }
    }
  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="card">
      <h2>{title}</h2>
      <p>Amount: {price.toLocaleString()}</p>
      <div className='panel'>
      <button className='Sell' onClick={sellItem}>Sell</button>
      <input type="number" placeholder="Quantity" className='Input' value={quantiTY} readOnly />
      <button className='Buy' onClick={buyItem} >Buy</button>
      </div>
    </div>
  )

}

export default Card