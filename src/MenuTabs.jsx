import React, { useState } from "react";

const MenuTabs = () => {
  const [active, setActive] = useState("food");

  return (
    <div className="text-center mt-4">
      <button 
        className={`tab-btn ${active === "food" ? "active" : ""}`}
        onClick={() => setActive("food")}
      >
        FOOD
      </button>
      <button 
        className={`tab-btn ${active === "drinks" ? "active" : ""}`}
        onClick={() => setActive("drinks")}
      >
        DRINKS
      </button>
      <button 
        className={`tab-btn ${active === "brunch" ? "active" : ""}`}
        onClick={() => setActive("brunch")}
      >
        BRUNCH
      </button>
    </div>
  );
};

export default MenuTabs;
