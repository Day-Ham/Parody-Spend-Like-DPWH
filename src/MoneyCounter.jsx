import { useEffect } from "react";
import { useState } from "react";
function MoneyCounter({ TotalMoney }) {
    const [displayMoney, setDisplayMoney] = useState(TotalMoney);
    useEffect(() => {
    // If the display hasn't reached the goal yet...
    if (displayMoney !== TotalMoney) {
      const difference = TotalMoney - displayMoney;
      
      // Calculate a "step" (how fast it moves)
      // Dividing by 10 makes it slow down as it gets closer
      const step = Math.ceil(Math.abs(difference) / 10);
      
      const timer = setTimeout(() => {
        if (difference > 0) {
          setDisplayMoney(displayMoney + step); // Counting up
        } else {
          setDisplayMoney(displayMoney - step); // Counting down
        }
      }, 20); // Speed of the tick (20ms)

      return () => clearTimeout(timer);
    }
  }, [TotalMoney, displayMoney]);
  return (
   <div>
    {/* The '?? 0' says: if displayMoney is null/undefined, use 0 instead */}
    <h1>₱{(displayMoney ?? 0).toLocaleString()}</h1>
  </div>
  );
}

export default MoneyCounter;