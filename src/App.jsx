import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Card'
import MoneyCounter from './MoneyCounter'
function App() {
  const [count, setCount] = useState(0)
  const [totalMoney, setTotalMoney] = useState(100000000000);

  const attemptToBuy = (priceChange) => {
    setTotalMoney(totalMoney - priceChange)
  }
  const attemptToSell = (priceChange) => {
    setTotalMoney(totalMoney + priceChange)
  }
const products = [
    { id: 1, title: "Cornetto", price: 20, description: "Classic snack" },
    { id: 2, title: "Flip Flops", price: 3, description: "Summer wear" },
    { id: 3, title: "Coca‑Cola Pack", price: 5, description: "Refreshing beverage" },
    { id: 4, title: "Movie Ticket", price: 12, description: "Night out entertainment" },
    { id: 5, title: "Book", price: 15, description: "Read something new" },
    { id: 6, title: "Lobster Dinner", price: 45, description: "Fine dining" },
    { id: 7, title: "Video Game", price: 60, description: "Fun at home" },
    { id: 8, title: "Amazon Echo", price: 99, description: "Smart home assistant" },
    { id: 9, title: "Year of Netflix", price: 100, description: "Streaming subscription" },
    { id: 10, title: "Air Jordans", price: 125, description: "Stylish sneakers" },
    { id: 11, title: "Airpods", price: 199, description: "Wireless earbuds" },
    { id: 12, title: "Gaming Console", price: 299, description: "Play games at home" },
    { id: 13, title: "Drone", price: 350, description: "Fly and capture footage" },
    { id: 14, title: "Smartphone", price: 699, description: "Stay connected" },
    { id: 15, title: "Bike", price: 800, description: "Exercise and commute" },
    { id: 16, title: "Kitten", price: 1500, description: "Adorable pet" },
    { id: 17, title: "Puppy", price: 1500, description: "Loyal companion" },
    { id: 18, title: "Auto Rickshaw", price: 2300, description: "Compact vehicle" },
    { id: 19, title: "Horse", price: 2500, description: "Equestrian friend" },
    { id: 20, title: "Acre of Farmland", price: 3000, description: "Agricultural land" },
    { id: 21, title: "Designer Handbag", price: 5500, description: "Luxury accessory" },
    { id: 22, title: "Hot Tub", price: 6000, description: "Relaxing soak" },
    { id: 23, title: "Luxury Wine", price: 7000, description: "Fine wine collection" },
    { id: 24, title: "Diamond Ring", price: 10000, description: "Sparkling jewelry" },
    { id: 25, title: "Jet Ski", price: 12000, description: "Water sport fun" },
    { id: 26, title: "Rolex", price: 15000, description: "Luxury watch" },
    { id: 27, title: "Ford F‑150", price: 30000, description: "Reliable truck" },
    { id: 28, title: "Monster Truck", price: 150000, description: "Extreme vehicle" },
    { id: 29, title: "Ferrari", price: 250000, description: "Supercar experience" },
    { id: 30, title: "Single Family Home", price: 300000, description: "Family residence" },
    { id: 31, title: "Gold Bar", price: 700000, description: "Investment metal" },
    { id: 32, title: "McDonalds Franchise", price: 1500000, description: "Business ownership" },
    { id: 33, title: "Superbowl Ad", price: 5250000, description: "Massive advertising" },
    { id: 34, title: "Yacht", price: 7500000, description: "Luxury vessel" },
    { id: 35, title: "M1 Abrams Tank", price: 8000000, description: "Military hardware" },
    { id: 36, title: "Formula 1 Car", price: 15000000, description: "Racing machine" },
    { id: 37, title: "Apache Helicopter", price: 31000000, description: "Advanced military aircraft" },
    { id: 38, title: "Mansion", price: 45000000, description: "Luxury living" },
    { id: 39, title: "Make a Movie", price: 100000000, description: "Hollywood production" },
    { id: 40, title: "Boeing 747", price: 148000000, description: "Private jet" },
    { id: 41, title: "Mona Lisa", price: 780000000, description: "Famous artwork" },
    { id: 42, title: "Skyscraper", price: 850000000, description: "Commercial building" },
    { id: 43, title: "Cruise Ship", price: 930000000, description: "Luxury travel" },
    { id: 44, title: "NBA Team", price: 2120000000, description: "Professional sports team" }
];

  return (
    <>
    <h1>Spend DPWH's Budget</h1>
    <MoneyCounter TotalMoney={totalMoney} />
    <div className='inventory-grid'>
     {products.map((product) => (
      <Card 
        title={product.title} 
        price={product.price}
        onBuy={attemptToBuy}
        onSell={attemptToSell}
      />
    ))}
    </div>  
    </>
  )
}

export default App
