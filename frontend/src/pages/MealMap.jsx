import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/MealMap.css';

const ORDINARY_MENU = {
  Monday: { 
    breakfast: "Fluffy Idli, Medu Vada with Traditional Lentil Sambar & Coconut Chutney", 
    lunch: "Steamed Rice, Drumstick Sambar, Cabbage Poriyal, Crispy Appalam & Curd", 
    snacks: "Masala Tea with Crispy Parle-G Biscuits", 
    dinner: "Soft Chapati, Vegetable Kurma, Steamed Rice & Pepper Rasam" 
  },
  Tuesday: { 
    breakfast: "Ven Pongal with Hot Ghee, Gothsu & Crispy Medu Vada", 
    lunch: "Lemon Rice, Potato Fry, Steamed Rice, Tomato Rasam & Curd", 
    snacks: "Filter Coffee with Protein-rich Protein Sundal", 
    dinner: "Crispy Plain Dosa, Podi Dosa with Tomato & Mint Chutney" 
  },
  Wednesday: { 
    breakfast: "Hot Poori with Spicy Potato Masala & Sooji Halwa", 
    lunch: "Rice, Vegetable Jalfrezi, Yellow Dal Tadka, Pickles & Roasted Papad", 
    snacks: "Hot Tea with Onion Samosa & Sweet Chutney", 
    dinner: "Steamed Idiyappam, Vegetable Stew, Steamed Rice & Buttermilk" 
  },
  Thursday: { 
    breakfast: "Rava Upma with Mixed Vegetables, Ginger Chutney & Banana", 
    lunch: "Steamed Rice, Spicy Garlic Rasam, Keerai Kootu (Spinach) & Curd", 
    snacks: "Ginger Tea with Spicy South Indian Mixture", 
    dinner: "Layered Parotta, Spicy Vegetable Salna, Steamed Rice & Dal" 
  },
  Friday: { 
    breakfast: "Onion Uttapam, Tomato Sambar, Green Chutney & Filter Coffee", 
    lunch: "Steamed Rice, Spinach Dal, Raw Banana Fry, Curd & Pickle", 
    snacks: "Filter Coffee with Hot Onion Bajji & Chutney", 
    dinner: "Wheat Parotta, Paneer Butter Masala, Steamed Rice & Rasam" 
  },
  Saturday: { 
    breakfast: "Toasted Bread with Butter & Jam, Veg Omelette & Milk", 
    lunch: "Vegetable Biryani with Basmati Rice, Onion Raitha & Bread Halwa", 
    snacks: "Tea with Crispy Dal Vada & Green Chillies", 
    dinner: "Veg Fried Rice, Gobi Manchurian Gravy & Spring Rolls" 
  },
  Sunday: { 
    breakfast: "Special Masala Dosa, Sambar, Three types of Chutneys", 
    lunch: "Special South Indian Meals: Sweet, Vada, Rice, Sambar, Rasam, Kootu", 
    snacks: "Masala Tea with Fresh Cream Cake", 
    dinner: "Schezwan Veg Noodles, Chilli Paneer & Tomato Sauce" 
  }
};

const PREMIUM_MENU = {
  Monday: { 
    breakfast: "Ghee Roast Masala Dosa, Medu Vada, Filter Coffee & Seasonal Fruits", 
    lunch: "Vegetable Pulav, Paneer Tikka Masala, Butter Naan & Gulab Jamun", 
    snacks: "Fresh Orange Juice with Grilled Cheese Sandwich", 
    dinner: "Butter Naan, Butter Chicken Masala / Paneer Butter Masala, Jeera Rice" 
  },
  Tuesday: { 
    breakfast: "Fluffy Pancakes with Maple Syrup, Scrambled Eggs & Hot Cocoa", 
    lunch: "Hyderabadi Chicken Biryani / Soya Chunk Biryani, Mirchi Ka Salan, Raitha", 
    snacks: "Fruit Smoothie with Oatmeal Raisin Cookies", 
    dinner: "Creamy White Sauce Pasta, Garlic Bread with Cheese & Garden Salad" 
  },
  Wednesday: { 
    breakfast: "Spanish Omelette, Multigrain Toast, Fresh Juice & Greek Yogurt", 
    lunch: "Mutton Rogan Josh / Mushroom Masala, Steamed Basmati Rice, Rumali Roti", 
    snacks: "Cardamom Tea with Crispy Vegetable Cutlet", 
    dinner: "Chicken Seekh Kebab / Paneer Tikka, Dal Makhani, Garlic Naan" 
  },
  Thursday: { 
    breakfast: "Stuffed Aloo Paratha with White Butter, Curd & Mango Pickle", 
    lunch: "Ghee Rice, Chicken Sukka / Soya Chaap, Dal Fry & Semiya Payasam", 
    snacks: "Watermelon Juice with Chocolate Chip Brownie", 
    dinner: "Thin Crust Farmhouse Pizza, Coke & Peri Peri Fries" 
  },
  Friday: { 
    breakfast: "Cinnamon French Toast with Honey, Sausages / Grilled Mushrooms", 
    lunch: "Coastal Fish Fry / Paneer 65, Steamed Rice, Fish Curry / Dal", 
    snacks: "Cold Coffee with Spicy Chicken/Veg Puff", 
    dinner: "Tandoori Chicken / Tandoori Paneer, Butter Roti, Jeera Rice" 
  },
  Saturday: { 
    breakfast: "Cheese Omelette, Hash Browns, Grilled Tomatoes & Cold Coffee", 
    lunch: "Prawn Curry / Mushroom Curry, Steamed Rice, Fish Fry / Paneer Fry", 
    snacks: "Chocolate Milkshake with Crispy French Fries", 
    dinner: "Classic Cheese Burger, Chicken Wings / Veg Nuggets, Pepsi" 
  },
  Sunday: { 
    breakfast: "Full English Breakfast: Eggs, Beans, Sausages, Mushrooms, Toast", 
    lunch: "Mixed Grill Platter, Dum Biryani, Raitha & Ice Cream with Chocolate Sauce", 
    snacks: "Masala Tea with Assorted French Pastries", 
    dinner: "Grilled Steak / Grilled Cottage Cheese, Mashed Potatoes, Steamed Veggies" 
  }
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEALS = [
  { id: 'breakfast', label: 'Breakfast', icon: '🍳' },
  { id: 'lunch', label: 'Lunch', icon: '🍱' },
  { id: 'snacks', label: 'Snacks', icon: '☕' },
  { id: 'dinner', label: 'Dinner', icon: '🍛' }
];

const MealMap = () => {
  const [messType, setMessType] = useState('ordinary');
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const [selectedDay, setSelectedDay] = useState(today);
  const [selectedMeal, setSelectedMeal] = useState('breakfast');

  const menu = messType === 'ordinary' ? ORDINARY_MENU : PREMIUM_MENU;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Mess Menu" />
        
        <div className="content-surface animate-fade-in">
          <header className="menu-header glass-card">
            <div className="header-text">
              <h2>Weekly Meal Map</h2>
              <p className="text-muted">Personalize your dining experience</p>
            </div>
            
            <div className="mess-toggle-container">
              <button 
                className={`toggle-btn ${messType === 'ordinary' ? 'active' : ''}`}
                onClick={() => setMessType('ordinary')}
              >
                Ordinary Mess
              </button>
              <button 
                className={`toggle-btn ${messType === 'premium' ? 'active' : ''}`}
                onClick={() => setMessType('premium')}
              >
                Premium Mess
              </button>
            </div>
          </header>

          <div className="meal-explorer glass-card">
            {/* Day Selector */}
            <div className="day-selector">
              {DAYS.map(day => (
                <button 
                  key={day} 
                  className={`day-tab ${selectedDay === day ? 'active' : ''} ${day === today ? 'is-today' : ''}`}
                  onClick={() => setSelectedDay(day)}
                >
                  <span className="day-name">{day.substring(0, 3)}</span>
                  {day === today && <span className="today-dot"></span>}
                </button>
              ))}
            </div>

            <div className="explorer-content">
              {/* Meal Sidebar */}
              <div className="meal-sidebar">
                {MEALS.map(meal => (
                  <button 
                    key={meal.id}
                    className={`meal-btn ${selectedMeal === meal.id ? 'active' : ''}`}
                    onClick={() => setSelectedMeal(meal.id)}
                  >
                    <span className="meal-btn-icon">{meal.icon}</span>
                    <span className="meal-btn-label">{meal.label}</span>
                  </button>
                ))}
              </div>

              {/* Display Area */}
              <div className="menu-display-area">
                <div className="display-card">
                  <div className="display-header">
                    <span className="display-icon">
                      {MEALS.find(m => m.id === selectedMeal)?.icon}
                    </span>
                    <div>
                      <h3>{MEALS.find(m => m.id === selectedMeal)?.label}</h3>
                      <p>{selectedDay}</p>
                    </div>
                  </div>
                  
                  <div className="food-content">
                    <div className="dish-cards-container">
                      {menu[selectedDay][selectedMeal]
                        .split(/, | & /)
                        .map((dish, index) => (
                          <div key={index} className="dish-card glass-card">
                            <span className="dish-dot"></span>
                            {dish}
                          </div>
                        ))
                      }
                    </div>
                    <div className="food-badge">
                      Available {selectedMeal === 'breakfast' ? '07:30 AM - 09:30 AM' : 
                               selectedMeal === 'lunch' ? '12:30 PM - 02:30 PM' :
                               selectedMeal === 'snacks' ? '04:30 PM - 05:30 PM' : '07:30 PM - 09:00 PM'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MealMap;
