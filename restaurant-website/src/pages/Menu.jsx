import { useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
// ADD THIS (no change to existing imports)
import { useMemo } from "react";

/* ================= MENU DATA ================= */

export const MENU_DATA = [
  
   {
    title: "Bottled",
    items: [
      { id: 101, name: "Water 500ml", price: 8, desc: "Refreshing water", image: "/menu/water500ml.jpeg" },
      { id: 102, name: "Water 1L", price: 12, desc: "Refreshing water", image: "/menu/water1l.jpeg" },
      { id: 103, name: "Sparkling Water", price:45, desc: "Refreshing sparkling water", image: "/menu/sparkling-water.jpeg" },
      { id: 104, name: "Red Bull", price: 50, desc: "Refreshing energy drink", image: "/menu/red-bull.jpeg" },
    ],
  }, {
    title: "Bull Blaster",
    items: [
      { id: 105, name: "Strawberry Shake", price: 85, desc: "Delicious strawberry shake", image: "/menu/strawberry-shake.jpeg" },
      { id: 106, name: "Pomegranate", price: 75, desc: "Fresh pomegranate juice", image: "/menu/pomegranate.jpeg" },
      { id: 107, name: "Passion Fruit", price: 75, desc: "Fresh pineapple juice", image: "/menu/pineapple-juice.jpeg" },
      { id: 108, name: "Peach", price: 75, desc: "Fresh peach juice", image: "/menu/peach-juice.jpeg" },
      { id: 109, name: "Mixed Berry", price: 75, desc: "Boysenberry, raspberry & Strawberry", image: "/menu/mixed-berry-juice.jpeg" },
      { id: 110, name: "Lime & Mint", price: 75, desc: "Fresh lime and mint juice", image: "/menu/lime-mint-juice.jpeg" },
    ],
  },
  {
    title: "Combos",
    items: [
      { id: 111, name: "Vermicelli Combo", price: 85, desc: "Chicken vermicelli noodles | stir fried ginger chicken in Thai basil leaves | chicken pandan| stir fried kankun | papaya salad | custard trifle| chilli sauce | cut chilli in vinegar.", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-17-at-00.39.18.jpeg" },
      { id: 112, name: "Sea Food Combo", price: 110, desc: "Sea food rice, sea food in chilli paste, butter fried prawns, stir fried kankun, papaya salad, sweet chilli sauce, cut chilli in vinegar, custard trifle", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Sea-Food-Combo.jpeg" },
      { id: 113, name: "Chilli Chicken Combo", price: 80, desc: "steamed rice, chicken in chilli paste, cuttle fish, stir fried kankun, cucumber salad, custard trifle, chilli sauce, cut chilli in vinegar", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Chilli-Chicken-Combo.jpeg" },
      { id: 114, name: "Fish Satay Combo", price: 105, desc: "Garlic and egg fried rice, fish satay, fish fingers, papaya salad, boiled vegetables, chilli paste, Papadam, custard trifle", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Fish-Satay-Combo.jpeg" },
      { id: 115, name: "Chicken Satay Combo", price: 105, desc: "Grlic & Egg rice | Chicken satay | Chicken fingers | Boiled Vegetables | Papaya Salad | custard trifle | chilli paste | papadam", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-17-at-00.41.40.jpeg" },
      { id: 116, name: "Pepper Beef Combo", price: 130, desc: "vegetable rice, pepper beef, beef satay, vegetable chop suey, Papaya Salad, sweet chilli sauce, chilli in vinegar, custard trifle", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Pepper-Beef-Combo.jpeg" },
      { id: 117, name: "Kang Kung Beef Combo", price: 130, desc: "corn rice, kang kung beef, buttered vegetable, pandan beef, mix salad, chilli in vinegar, sweet chilli sauce, custard trifle", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Kang-Kung-Beef-Combo.jpeg" },
      { id: 118, name: "Thai Combo", price: 85, desc: "Thai chicken rice | stir fried chicken in Ginger | chicken pandan | Stir Fried kankun | Papaya Salad | Custard trifle | chilli sauce | Cut Chilli Vinegar.", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-17-at-00.44.23.jpeg" },    ],
  },
  {
    title: "Desserts",
    items: [
      { id: 119, name: "Kashikeyo Cake", price: 45, desc: "Delicious kashikeyo cake", image: "/menu/kashikeyo-cake.jpeg" },
      { id: 120, name: "Kanamadhu Cake", price: 42, desc: "Delicious kanamadhu cake", image: "/menu/kanamadhu-cake.jpeg" },
      { id: 121, name: "Fruit Platter ", price: 60, desc: "Fresh fruit platter", image: "/menu/fruit-platter.jpeg" },
    ],
  },
  {
    title: "Frappuccino",
    items: [
      { id: 122, name: "Vanilla", price: 65, desc: "Vanilla frappuccino", image: "/menu/vanilla-frappuccino.jpeg" },
      { id: 123, name: "White Chocolate", price: 65, desc: "White chocolate frappuccino", image: "/menu/white-chocolate-frappuccino.jpeg" },
      { id: 124, name: "Salted Caramel", price: 65, desc: "Salted caramel frappuccino", image: "/menu/salted-caramel-frappuccino.jpeg" },
      { id: 125, name: "Mocha", price: 65, desc: "Mocha frappuccino", image: "/menu/mocha-frappuccino.jpeg" },      { id: 126, name: "ButterScotch", price: 75, desc: "Butterscotch frappuccino", image: "/menu/butter-frappuccino.jpeg" },
      { id: 126, name: "Hazelnut", price: 65, desc: "Hazelnut frappuccino", image: "/menu/hazelnut-frappuccino.jpeg" },
      { id: 127, name: "Classic", price: 65, desc: "Classic frappuccino", image: "/menu/classic-frappuccino.jpeg" },
    ],
  },
   {
    title: "Frappuccino Must Try!!",
    items: [
      { id: 128, name: "White Sand", price: 70, desc: "White Chocolate, Iced Coffee, Milk & Ice Cream", image: "/menu/kashikeyo-cake.jpeg" },
      { id: 129, name: "Shaky Nuts", price: 75, desc: "Chocolate, Hazelnut, Iced Coffee, Milk & Ice Cream", image: "/menu/kanamadhu-cake.jpeg" },
      { id: 130, name: "Salted Caramel Float", price: 85, desc: "Salted Caramel, Iced Coffee, Milk & Ice Cream", image: "/menu/fruit-platter.jpeg" },
      { id: 131, name: "Banofee", price: 80, desc: "Banana, Chocolate, Iced Coffee, Milk & Ice Cream", image: "/menu/banofee.jpeg" },

    ],
  },
  {
    title: "Fresh Juice",
    items: [
      { id: 132, name: "Watermelon", price: 60, desc: "Fresh watermelonbeef juice", image: "/menu/watermelon-juice.jpeg" },
      { id: 133, name: "Pomegranate", price: 60, desc: "Fresh pomegranate juice", image: "/menu/pomegranate-juice.jpeg" },
      { id: 134, name: "Pineapple", price: 60, desc: "Fresh pineapple juice", image: "/menu/pineapple-juice.jpeg" },
      { id: 135, name: "Orange", price:60, desc: "Fresh orange juice", image: "/menu/orange-juice.jpeg" },
      { id: 136, name: "Go Detox", price:60, desc: "Mixed Fruit, Pineapple & Papaya", image: "/menu/kiwi-juice.jpeg" },
      { id: 137, name: "Mango", price:60, desc: "Fresh mango juice", image: "/menu/mango-juice.jpeg" },      { id: 138, name: "Guava", price: 75, desc: "Fresh guava juice", image: "/menu/guava-juice.jpeg" },
      { id: 138, name: "Fruitify", price: 60, desc: "Lemon, Orange, Apple and Carrot", image: "/menu/fruitify-juice.jpeg" },
      { id: 139, name: "Lime", price: 60, desc: "Fresh lime juice", image: "/menu/lime-juice.jpeg" },
    ],
  },
   {
    title: "Drinks",
    items: [
      { id: 140, name: "Nescafe Milk", price: 20, desc: "Nescafe milk", image: "/menu/nescafe-milk.jpeg" },
      { id: 141, name: " Nescafe Black ", price:15, desc: "Nescafe black coffee", image: "/menu/nescafe-black.jpeg" },
      { id: 142, name: "Milo", price: 45, desc: "Milo hot drink", image: "/menu/milo.jpeg" },
      { id: 143, name: "Lavazza Milk", price: 35, desc: "Lavazza milk coffee", image: "/menu/lavazza-milk.jpeg" },
      { id: 144, name: "Lavazza Black", price: 30, desc: "Lavazza black coffee", image: "/menu/lavazza-black.jpeg" },
      { id: 145, name: "Hot Chocolate", price: 50, desc: "Rose, Butterscotch, Vanilla, Hazelnut or Salted Caramel", image: "/menu/hot-chocolate.jpeg" },
      { id: 146, name: "Expresso", price: 30, desc: "Expresso coffee", image: "/menu/expresso.jpeg" },
      { id: 147, name: "Double Expresso", price: 45, desc: "Double expresso coffee", image: "/menu/double-expresso.jpeg" },
      { id: 148, name: "Coffee Latte", price: 45, desc: "Coffee latte", image: "/menu/coffee-latte.jpeg" },
      { id: 149, name: "Cappuccino", price: 40, desc: "Cappuccino coffee", image: "/menu/cappuccino.jpeg" },
      { id: 150, name: "Affogato", price:35, desc: "Affogato coffee", image: "/menu/affogato.jpeg" },
      { id: 151, name: "Americano", price: 50, desc: "Americano coffee", image: "/menu/americano.jpeg" },
    ],
  }, {
    title: "Hot Tea",
    items: [
      { id: 152, name: "Mint Tea", price: 15, desc: "Fresh mint tea", image: "/menu/mint-tea.jpeg" },
      { id: 153, name: "Milk Tea", price: 15, desc: "Milk tea", image: "/menu/milk-tea.jpeg" },
      { id: 154, name: "Lemon Tea", price: 15, desc: "Fresh lemon tea", image: "/menu/lemon-tea.jpeg" },
      { id: 155, name: "Lemon Ginger Honey Tea", price: 20, desc: "Fresh lemon ginger tea", image: "/menu/lemon-ginger-tea.jpeg" },
      { id: 156, name: "Green Tea", price: 15, desc: "Fresh green tea", image: "/menu/green-tea.jpeg" },
      { id: 157, name: "Black Tea", price: 5, desc: "Fresh black tea", image: "/menu/black-tea.jpeg" },
      { id: 158, name: "Bombey Tea", price: 25, desc: "Fresh bombey tea", image: "/menu/bombey-tea.jpeg" },
      { id: 159, name: "Chai Cinnamon Milk Tea", price: 30, desc: "Fresh chai cinnamon milk tea", image: "/menu/chai-cinnamon-milk-tea.jpeg" },
      { id: 160, name: "Flavored Tea", price: 25, desc: "Strawberry, Mixed Berry or Blueberry", image: "/menu/flavored-tea.jpeg" },
    ],
  }, {
    title: "Indian Corner",
    items: [
      { id: 161, name: "Chicken Biryani", price: 85, desc: "Biryani rice, fried chicken served with fried egg and raitha", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Biryani.jpeg" },
      { id: 162, name: "Butter Chicken ", price: 75, desc: "Butter Chicken w/ rice or parata Chunks Of Grilled Chicken Cooked In a Buttery tomato based gravy", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Butter-Chicken.jpeg" },
      { id: 163, name: "Tandoori Chicken", price: 80, desc: "Tandoori Chicken w/ rice or parata Roasted chicken and spices in a tandoor, a cylindrical clay oven", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Tandoori-Chicken.jpeg" },
    ],
  }, 
  {
    title: "Kotthu",
    items: [
      { id: 164, name: "Chicken Kotthu", price: 75, desc: "Diced roti with chicken served with Papadam & salad", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Chicken-Kottu.jpeg" },
      { id: 165, name: "Octobus Kotthu", price: 90, desc: "Diced roti with octopus Served with Papadam & salad", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Octopus-Kottu.jpeg" },
      { id: 166, name: "Valhomas Kotthu", price: 75, desc: "Diced roti with Valhomas Served with Papadam & salad", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Valhomas-Kottu.jpeg" },
      { id: 167, name: "Mix  Kotthu", price: 85, desc: "Diced roti with mixed meat Served with Papadam & salad", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Mix-Kottu-scaled.jpeg" },
      { id: 168, name: "Beef Kotthu", price:80, desc: "Diced roti with beef served with Papadam & salad", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Beef-Kottu.jpeg" },
      { id: 169, name: "Tuna Kotthu", price: 75, desc: "Diced roti with tuna served with Papadam & salad", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Tuna-Kottu.jpeg" },
    ],
  },
   {
    title: "Lemonade",
    items: [
      { id: 170, name: "Strawberry Lemonade", price: 85, desc: "Fresh strawberry lemonade", image: "/menu/strawberry-lemonade.jpeg" },
      { id: 171, name: "Peach Lemonade", price: 75, desc: "Fresh peach lemonade", image: "/menu/peach-lemonade.jpeg" },
      { id: 172, name: "Mango Lemonade", price: 75, desc: "Fresh mango lemonade", image: "/menu/mango-lemonade.jpeg" },
      { id: 173, name: "Lime&Mint", price: 75, desc: "Fresh lemon lemonade", image: "/menu/lemon-lemonade.jpeg" },
      { id: 174, name: "Orange Lemonade", price: 75, desc: "Fresh orange lemonade", image: "/menu/orange-lemonade.jpeg" },
      { id: 175, name: "Kiwi Lemonade", price: 75, desc: "Fresh kiwi lemonade", image: "/menu/kiwi-lemonade.jpeg" },
      { id: 176, name: "Lemon&Ginger Lemonade", price: 75, desc: "Fresh lemon and ginger lemonade", image: "/menu/lemon-ginger-lemonade.jpeg" },
      { id: 177, name: "PassionFruit Lemonade", price: 75, desc: "Fresh pineapple lemonade", image: "/menu/pineapple-lemonade.jpeg" },
      { id: 178, name: "Apple Lemonade", price: 75, desc: "Fresh watermelon lemonade", image: "/menu/watermelon-lemonade.jpeg" },    ],
  },
   {
    title: "Margarites",
    items: [
      { id: 179, name: "Strawberry Margarite", price: 85, desc: "Fresh strawberry margarite", image: "/menu/strawberry-margarite.jpeg" },
      { id: 180, name: "Mango Margarite", price: 75, desc: "Fresh mango margarite", image: "/menu/mango-margarite.jpeg" },
      { id: 181, name: "PassionFruit Margarite", price: 75, desc: "Fresh orange margarite", image: "/menu/orange-margarite.jpeg" },
      { id: 182, name: "Papaya Margarite", price: 75, desc: "Fresh lemon and ginger margarite", image: "/menu/lemon-ginger-margarite.jpeg" },
    ],
  }, 
  {
    title: "Milkshakes",
    items: [
      { id: 183, name: "VirginColada Milkshake", price: 85, desc: "Creamy white milkshake", image: "/menu/white-milkshake.jpeg" },
      { id: 184, name: "Chocolate Milkshake", price: 75, desc: "Rich chocolate milkshake", image: "/menu/chocolate-milkshake.jpeg" },
      { id: 185, name: "Strawberry Milkshake", price: 75, desc: "Fresh strawberry milkshake", image: "/menu/strawberry-milkshake.jpeg" },
      { id: 186, name: "Vanilla Milkshake", price: 75, desc: "Creamy vanilla milkshake", image: "/menu/vanilla-milkshake.jpeg" },
      { id: 187, name: "Butterscotch", price: 75, desc: "Cookies and cream milkshake", image: "/menu/cookies-and-cream-milkshake.jpeg" },
      { id: 188, name: "Banana Milkshake", price: 75, desc: "Fresh banana milkshake", image: "/menu/banana-milkshake.jpeg" },
      { id: 189, name: "Oreo Milkshake", price: 75, desc: "Oreo milkshake", image: "/menu/oreo-milkshake.jpeg" },
      { id: 190, name: "Mango Milkshake", price: 75, desc: "Fresh mango milkshake", image: "/menu/mango-milkshake.jpeg" },
          { id: 191, name: "Hazelnut", price: 75, desc: "Hazelnut frappuccino", image: "/menu/hazelnut-frappuccino.jpeg" },

    ],
  }, 
  {
    title: "Mocktails",
    items: [
      { id: 192, name: "Summer Spiritz", price: 85, desc: "Strawberry, Apple, Mint & Soda Water", image: "/menu/summer-spiritz.jpeg" },
      { id: 193, name: "Strawberry Daiquiri", price: 75, desc: "Strawberry, Lime & Mint", image: "/menu/strawberry-daiquiri.jpeg" },
      { id: 194, name: "Planters Punch", price: 75, desc: "Passion Orange, Pomergranate, Pineapple & Soda Wate", image: "/menu/orange-daiquiri.jpeg" },
      { id: 195, name: "Falooda", price: 75, desc: "Fresh falooda mocktail", image: "/menu/falooda.jpeg" },
      { id: 196, name: "Ocean Wave", price: 75, desc: "Lychee, Coconut Pineapple, Blue Curacao, Lime & Soda", image: "/menu/peach-daiquiri.jpeg" },
    ],
  },
  
  {
    title: "Mojito",
    items: [
      { id: 197, name: "Strawberry Mojito", price: 85, desc: "Refreshing strawberry mojito", image: "/menu/strawberry-mojito.jpeg" },
      { id: 198, name: "Pomegranate Mojito", price: 75, desc: "Refreshing pomegranate mojito", image: "/menu/pomegranate-mojito.jpeg" },     
      { id: 199, name: "PassionFruit Mojito", price: 75, desc: "Refreshing mango mojito", image: "/menu/mango-mojito.jpeg" },
      { id: 200, name: "Blueberry Mojito", price: 75, desc: "Refreshing blueberry mojito", image: "/menu/blueberry-mojito.jpeg" },
      { id: 201, name: "Lime & Mint", price: 75, desc: "Refreshing kiwi mojito", image: "/menu/kiwi-mojito.jpeg" },
    ],
  }, 
  {
    title: "Mojito Recommended",
    items: [     
       { id: 202, name: "Sweet Morning", price: 75, desc: "Apple, Lychee, Lime, Mint & Soda Water", image: "/menu/sweet-morning-mojito.jpeg" },
      { id: 203, name: "Mixed Berry", price: 75, desc: "Boysenberry, Raspberry, Strawberry, Lime, Mint & Soda Wate", image: "/menu/mixed-berry-mojito.jpeg" },
      { id: 204, name: "Kiwi Berry", price: 75, desc: "Kiwi, Strawberry, Lime, Mint & Soda Water", image: "/menu/kiwi-berry-mojito.jpeg" },
      { id: 205, name: "Green Forest", price: 75, desc: "Orange, Passion, Blue Curacao, Lime, Mint & Soda Water", image: "/menu/mango-berry-mojito.jpeg" },
      { id: 206, name: "Hurricane", price: 75, desc: "Lemon, Ginger, Honey, Lime, Mint & Soda Water", image: "/menu/hurricane-mojito.jpeg" },
    ],
  }, 
   {
    title: "Noodles",
    items: [
      { id: 207, name: "Valhomas Fried Noodles", price: 70, desc: "fried Valhomas and vegetables served with fried egg & Papadam", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Valhomas-Fried-Noodles.jpeg" },
      { id: 208, name: "Beef Noodles", price: 75, desc: "fried noodles with beef and vegetables served with fride egg & Papadam", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Beef-Noodles.jpeg" },
      { id: 209, name: "Bami Goren", price: 80, desc: "mixed meat fried noodles with fride egg & Papadam", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Bami-Goren.jpeg" },
      { id: 210, name: "Tuna Noodles", price: 80, desc: "fride noodles with tuna and vegetables served with fride egg & Papadam", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Tuna-Noodles.jpeg" },
    ],
  },
  
  {
    title: "Over The Iced",
    items: [
      { id: 211, name: "Thai Iced Tea", price: 85, desc: "Refreshing Thai iced tea", image: "/menu/thai-iced-tea.jpeg" },
      { id: 212, name: " Iced Latte", price: 75, desc: "Refreshing tuna iced tea", image: "/menu/tuna-iced-tea.jpeg" },
      { id: 213, name: "Iced Chocolate", price: 75, desc: "Refreshing iced chocolate", image: "/menu/iced-chocolate.jpeg" },
      { id: 214, name: "Iced Americano", price: 75, desc: "Refreshing iced vanilla", image: "/menu/iced-vanilla.jpeg" },
      { id: 215, name: "Iced Mocha", price: 75, desc: "Refreshing iced caramel", image: "/menu/iced-caramel.jpeg" },
      { id: 216, name: "Iced Tea", price: 75, desc: "Refreshing iced tea", image: "/menu/iced-tea.jpeg" },      { id: 217, name: "Iced Americano", price: 75, desc: "Refreshing iced mango", image: "/menu/iced-mango.jpeg" },
    ],
  },
   {
    title: "Pizza",
    items: [
      { id: 217, name: "Tuna Pizza", price: 70, desc: "Flattened bread dough spread with a tuna and sauce mixtur", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Tuna-Pizza.jpeg" },
      { id: 218, name: "Meat Lovers Pizza", price: 75, desc: "Flattened bread dough spread with a mixture meat", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Meat-Lovers-Pizza.jpeg" },
      { id: 219, name: "BBQ Chicken Pizza", price: 80, desc: "flattened bread dough spread with a BBQ chicken and sauce mixture", image: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/BBQ-Chicken-Pizza.jpeg" },
    ],
  },
  {
    title: "Rice",
    items: [
      { id: 220, name: "Valhomas Fried Rice", price: 70, desc: "Valhomas fride rice , cut cucumber , Papadam & fried egg  ", image: "/menu/valhomas-fried-rice.jpeg" },
      { id: 221, name: "Chicken Fried Rice", price: 75, desc: "chicken fried rice , cut cucumber , Fried egg & Papadam", image: "/menu/chicken-fried-rice.jpeg" },      { id: 222, name: "Spicy chicken Fried Rice", price: 70, desc: "Egg fried rice", image: "/menu/egg-fried-rice.jpeg" },
      { id: 222, name: "Beef Fried Rice", price: 75, desc: "Beef fried rice , cut cucumber , Papadam & fried egg", image: "/menu/beef-fried-rice.jpeg" },
      { id: 223, name: "Sour Fish Rice", price: 80, desc: "garlic rice, spicy sour fish, stir fried kankun, Papadam & fried egg ", image: "/menu/shrimp-fried-rice.jpeg" },
      { id: 224, name: "Sea Food Fried Rice", price: 80, desc: "Seafood Fried Rice, Cut Cucumber, Fried Egg & Papadam", image: "/menu/prawn-fried-rice.jpeg" },
      { id: 225, name: "Tuna Fried Rice", price: 70, desc: "Tuna fried rice , cut cucumber , fried egg & Papadam  ", image: "/menu/tuna-fried-rice.jpeg" },
      { id: 226, name: "Nasi Goreng", price: 75, desc: "mixed meat fried rice with fried egg & Papadam", image: "/menu/nasi-goreg.jpeg" },
      { id: 227, name: "Honey Oyster Hot Chicken", price: 75, desc: "stir fried spicy chicken with honey , garlic rice , stir fried & Papadam", image: "/menu/honey-oyster-hot-chicken.jpeg" },
      { id: 228, name: "Chicken Satay Rice", price: 70, desc: "Garlic With Egg Rice and Chicken Satay", image: "/menu/chicken-satay-rice.jpeg" },
      { id: 229, name: "Chicken Pandan Rice", price: 70, desc: "Thai veg rice , chicken in pandan leaf , papaya salad & Papadam", image: "/menu/chicken-pandan-rice.jpeg" },
      { id: 230, name: "Chicken Corden Bleu", price: 70, desc: "Deep fried chicken with cheese, ham, mesh potato & mixed salad", image: "/menu/chicken-corden-bleu-rice.jpeg" },
      { id: 231, name: " BBQ Chicken  Rice", price: 70, desc: "Garlic rice , BBQ chicken , mixed vegetables , Papadam & fried egg", image: "/menu/bbq-chicken-rice.jpeg" },
    ],
  },
 {
    title: "Sandwich & Toast",
    items: [
      { id: 232, name: "Tuna & Cheese Toast", price: 60, desc: "Toasted tuna cheese", image: "/menu/tuna-cheese-toast.jpeg" },
      { id: 233, name: "Tuna Sandwich", price: 65, desc: "Fresh tuna sandwich", image: "/menu/tuna-sandwich.jpeg" },
    ],
  },{
    title: "Smoothies",
    items: [
      { id: 234, name: "Pleasure", price: 60, desc: "Delicious pleasure smoothie", image: "/menu/pleasure-smoothie.jpeg" },
      { id: 235, name: "Mixed Berries", price: 65, desc: "Fresh mixed berries smoothie", image: "/menu/mixed-berries-smoothie.jpeg" },
      { id: 236, name: "Mango Passion Coconut", price: 65, desc: "Fresh mango passion coconut smoothie", image: "/menu/mango-passion-coconut-smoothie.jpeg" },
      { id: 237, name: "Strawberry Banana", price: 65, desc: "Fresh strawberry banana smoothie", image: "/menu/strawberry-banana-smoothie.jpeg" },
      { id: 238, name: "Pineapple Coconut", price: 65, desc: "Fresh pineapple coconut smoothie", image: "/menu/pineapple-coconut-smoothie.jpeg" },
      { id: 239, name: "Chocolate Hazelnut", price: 65, desc: "Delicious chocolate hazelnut smoothie", image: "/menu/chocolate-hazelnut-smoothie.jpeg" },
      { id: 240, name: "Vanilla Bean", price: 65, desc: "Delicious vanilla bean smoothie", image: "/menu/vanilla-bean-smoothie.jpeg" },
      { id: 241, name: "Mango Lychee", price: 65, desc: "Delicious mango lychee smoothie", image: "/menu/mango-lychee-smoothie.jpeg" },
      { id: 242, name: "Exotica", price: 65, desc: "Delicious exotica smoothie", image: "/menu/exotica-smoothie.jpeg" },
      { id: 243, name: "Avacodo", price: 65, desc: "Delicious avacodo smoothie", image: "/menu/avacodo-smoothie.jpeg" },
      { id: 244, name: "Caramel Macchiato", price: 65, desc: "Delicious caramel macchiato smoothie", image: "/menu/caramel-macchiato-smoothie.jpeg" },
    ],
  },{
    title: "Smoothies Must Try!!",
    items: [
      { id: 245, name: "Twisted Berries", price: 60, desc: "Blueberry, Green Tea, Milk, Yogurt & Ice Cream", image: "/menu/twisted-berries-smoothie.jpeg" },
      { id: 246, name: "Summer Time", price: 65, desc: "Passion, Mango, Milk & Yogurt", image: "/menu/summer-time-smoothie.jpeg" },
      { id: 247, name: "Funcky Fruit", price: 65, desc: "Banana, Avocado, Milk & Yogurt", image: "/menu/funcky-fruit-smoothie.jpeg" },
      { id: 248, name: "Chicky Monkey ", price: 65, desc: "Strawberry, Banana, Milk, Yogurt & Honey", image: "/menu/chicky-monkey-smoothie.jpeg" },
      { id: 249, name: "Mango Magic", price: 65, desc: "Delicious mango magic smoothie", image: "/menu/mango-magic-smoothie.jpeg" },
    ],
  },{
    title: "Snacks",
    items: [
      { id: 250, name: "Tuna & Cheese Toast", price: 60, desc: "cheese tuna toast with fries", image: "/menu/tuna-cheese-toast.jpeg" },
      { id: 251, name: "Tuna Sandwich", price: 65, desc: "Tuna, Lettuce and tomato sandwich with fries", image: "/menu/tuna-sandwich.jpeg" },
      { id: 252, name: "Tuna Toast", price: 65, desc: "Tuna toast served with fries", image: "/menu/tuna-toast.jpeg" },
      { id: 253, name: "Tuna & Cheese Sandwich", price: 65, desc: "cheese tuna, lettuce, tomato with fries", image: "/menu/tuna-cheese-sandwich.jpeg" },
      { id: 254, name: "Tuna & Avocado Sandwich", price: 65, desc: "Fresh tuna & avocado sandwich", image: "/menu/tuna-avocado-sandwich.jpeg" },
      { id: 255, name: "Tuna & Egg Sandwich", price: 65, desc: "Fresh tuna & egg sandwich", image: "/menu/tuna-egg-sandwich.jpeg" },
      { id: 256, name: "Tuna & Mayo Sandwich", price: 65, desc: "Fresh tuna & mayo sandwich", image: "/menu/tuna-mayo-sandwich.jpeg" },
      { id: 257, name: "Tuna & Lettuce Sandwich", price: 65, desc: "Fresh tuna & lettuce sandwich", image: "/menu/tuna-lettuce-sandwich.jpeg" },
      { id: 258, name: "French Fries", price: 65, desc: "deep fried potatoes", image: "/menu/french-fries.jpeg" },
      { id: 259, name: "Fish &Chips", price: 65, desc: "fried fish with french fries", image: "/menu/fish-chips.jpeg" },
      { id: 260, name:"Crispy Chicken ", price :65 ,desc:"Deep fried crispy chicken sandwich with fries ",image:"https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Crispy-Chicken-.jpeg"},
      { id: 261 , name: "Club Chicken", price: 65, desc: "meat and lettuce, tomato, mayonnaise sandwich with fries", image: "/menu/club-chicken.jpeg" },
      { id: 262, name: "Chicken Toast", price: 65, desc: "chicken toast served with fries", image: "/menu/chicken-toast.jpeg" },
      { id: 263, name: "Blongnese Cheese fries", price: 65, desc: "deep fried potatoes covered in bolognese sauce", image: "/menu/blongnese-cheese-fries.jpeg" },
      { id: 264, name: "Chicken & Cheese  Toast", price: 65, desc: "chicken, cheese toast served with fries", image: "/menu/chicken-cheese-toast.jpeg" },
      { id: 265, name:"Chicken  Sandwich", price :65 ,desc:"Chicken, Lettuce and tomato sandwich with fries",image:"https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/10/Chicken-Sandwich.jpeg"}
    ],
  },
  {
    title: "Spaghetti & Pasta",
    items: [
      { id: 266, name: "Spaghetti Bolognese", price: 60, desc: "Spaghetti in bolognese sauce", image: "/menu/spaghetti-bolognese.jpeg" },
      { id: 267, name: "Valhomas Agilo olie", price: 65, desc: "Spaghetti with Valhomas , garlic and chilli flakes fried in olive oil", image: "/menu/valhomas-agilo-olie.jpeg" },
      { id: 268, name: "Penne Arrabiata", price: 65, desc: "penne in arrabbiata sauce", image: "/menu/penne-arrabiata.jpeg" },
      { id: 269, name: "Beef Lasagna", price: 65, desc: "Stacked layers of flat pasta with beef fillings and cheese", image: "/menu/beef-lasagna.jpeg" },
      { id: 270, name: "Carbonara", price: 65, desc: "white sauce penne", image: "/menu/carbonara.jpeg" },
    ],
  },
   {
    title: "Speciality",
    items: [
      { id: 271, name: "Tropicolado", price: 60, desc: "Mango, Banana. Coconut, Pineapple, Home-made Ice Cream & Milk", image: "/menu/speciality-tropicolado.jpeg" },
      { id: 272, name: "Salted Caramel Bubblegum", price: 65, desc: "Salted Caramel, Bubblegum. Ice Cream & Milk", image: "/menu/speciality-salted-caramel-bubblegum.jpeg" },
      { id: 273, name: "Praline Cookie", price: 65, desc: "Butterscotch, Hazelnut, Cookie Rusk, Home-made Ice Cream & Milk", image: "/menu/speciality-praline-cookie.jpeg" },
      { id: 274, name: "Oreo ultimate", price: 65, desc: "White Chocolate, Vanilla, Oreo Cream, Home-made Ice Cream & Milk", image: "/menu/speciality-oreo-ultimate.jpeg" },
      { id: 275, name: "House Milo", price: 65, desc: "Chocolate, Milo, Vanilla, Home-made Ice Cream & Milk", image: "/menu/speciality-house-milo.jpeg" },
      { id: 276, name: "Fruit Bowl", price: 65, desc: "Mango, Banana, Papaya, Home-made Ice Cream & Milk", image: "/menu/speciality-fruit-bowl.jpeg" },
      { id: 277, name: "Ferrero Monster", price: 65, desc: "Chocolate, Hazelnut, Nutella, Home-made Ice Cream & Milk", image: "/menu/speciality-ferrero-monster.jpeg" },
      { id: 278, name: "Berry-Licous", price: 65, desc: "Boysenberry, raspberry, Strawberry, Home-made Ice Cream & Milk", image: "/menu/speciality-berry-licous.jpeg" },
    ],
  },
   {
    title: "Starters",
    items: [
      { id: 279, name: "Mixed Vegetable Salad", price: 60, desc: "Chopped lettuce and mixed vegetables", image: "/menu/mixed-vegetable-salad.jpeg" },
      { id: 280, name: "Creamy Chicken Soup", price: 65, desc: "Tender Chicken, fresh milk and cream served with a bum and Butter", image: "/menu/creamy-chicken-soup.jpeg" },
      { id: 281, name: "Coleslaw Salad", price: 65, desc: "Thinly Sliced cabbage and carrot mixed with mayonnaise", image: "/menu/coleslaw-salad.jpeg" },
      { id: 282, name: "Chicken Caeser Salad", price: 65, desc: "Lettuce, chicken, egg, cheese and mayonnaise served with garlic bread", image: "/menu/chicken-caeser-salad.jpeg" },
      { id: 283, name: "Green Salad", price: 65, desc: "fine chopped cucumber, green olives, lettuce and green apples", image: "/menu/mushroom-with-veggies.jpeg" },
    ],
  },
  
];

export const ALL_ITEMS = MENU_DATA.flatMap(sec => sec.items);

/* ================= COMPONENT ================= */

export default function Menu() {

const navigate = useNavigate();
const location = useLocation();
const sectionRefs = useRef({});

const { id } = useParams();
const [search, setSearch] = useState("");

/* ================= NEW ADDITIONS ================= */

const cartContext = useCart() || {};
const totalItems = cartContext.totalItems || 0;

const [currentSlide, setCurrentSlide] = useState(0);

const OFFER_SLIDES = [
  {
    id: 1,
    title: "Flat 20% OFF",
    subtitle: "Weekend Special",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    id: 2,
    title: "Buy 1 Get 1 Free",
    subtitle: "Selected Items Only",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
  },
  {
    id: 3,
    title: "Free Drink Above ރ199",
    subtitle: "Limited Time Offer",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
  },
];

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) =>
      prev === OFFER_SLIDES.length - 1 ? 0 : prev + 1
    );
  }, 3000);

  return () => clearInterval(interval);
}, []);


/* ================= EXISTING LOGIC (UNCHANGED) ================= */

const [openSections, setOpenSections] = useState(
  MENU_DATA.reduce((acc, section) => {
    acc[section.title] = true;
    return acc;
  }, {})
);

const toggleSection = (title) => {
  setOpenSections(prev => ({
    ...prev,
    [title]: !prev[title],
  }));
};

useEffect(() => {
  const params = new URLSearchParams(location.search);
  const category = params.get("category");

  if (category) {
    setOpenSections(prev => {
      const updated = {};
      MENU_DATA.forEach(section => {
        updated[section.title] =
          section.title.toLowerCase() === category.toLowerCase();
      });
      return updated;
    });


    setTimeout(() => {
      const element = sectionRefs.current[category];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 200);
  }
}, [location.search]);



const cart = cartContext.cart || cartContext.cartItems || {};
const addItem = cartContext.addItem || cartContext.addToCart;
const removeItem = cartContext.removeItem || cartContext.removeFromCart;

const selectedItem = ALL_ITEMS.find(item => item.id === Number(id));
const getQty = (itemId) => cart[itemId]?.qty || 0;

// updated viewcart
const [isOrdering, setIsOrdering] = useState(false);

const cartTotal = useMemo(() => {
  if (!cart) return 0;

  return Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
}, [cart]);
return (
  <section className="max-w-5xl mx-auto px-4 pt-28 pb-36">

    {/* ===== STYLED MENU TITLE ===== */}
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center gap-4 text-gray-500">
        <span className="w-10 h-px bg-gray-400"></span>
        <h2 className="text-xl tracking-[0.4em] font-light uppercase">
          Menu
        </h2>
        <span className="w-10 h-px bg-gray-400"></span>
      </div>
    </div>

    {/* ===== OFFER SLIDER ===== */}
    <div className="relative mb-8 overflow-hidden rounded-xl shadow-lg h-48">
      {OFFER_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-6 text-white">
            <h2 className="text-2xl font-bold">{slide.title}</h2>
            <p className="text-sm">{slide.subtitle}</p>
          </div>
        </div>
      ))}

      <div className="absolute bottom-3 right-4 flex gap-2">
        {OFFER_SLIDES.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentSlide ? "bg-orange-500" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>

    {/* SEARCH (NO DROPDOWN NOW) */}
    <input
      type="text"
      placeholder="Search for dishes"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full mb-8 px-6 py-4 bg-gray-100 rounded-full focus:outline-none"
    />

    {/* MENU SECTIONS */}
    <div className="space-y-6">
      {MENU_DATA.map(section => {
        const filteredItems = section.items.filter(item =>
          item.name.toLowerCase().includes(search.toLowerCase())
        );

        if (search && filteredItems.length === 0) return null;

        return (
          <div
            key={section.title}
            ref={el => (sectionRefs.current[section.title] = el)}
            className="border rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex justify-between items-center px-4 py-4 bg-gray-100 font-semibold text-left"
            >
              {section.title}
              <span>{openSections[section.title] ? "▲" : "▼"}</span>
            </button>

            {openSections[section.title] && (
              <div className="p-4 space-y-6 bg-white">
                {filteredItems.map(item => {
                  const qty = getQty(item.id);

                  return (
                    <div
                      key={item.id}
                      className="flex justify-between items-center border-b pb-6 cursor-pointer"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      <div className="flex-1 pr-4">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                        <p className="mt-1 font-medium">ރ{item.price}</p>
                      </div>

                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-28 h-24 rounded-lg object-cover"
                        />

                        {qty > 0 ? (
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white border flex items-center gap-3 px-3 py-1 rounded shadow">
                            <button onClick={() => removeItem?.(item.id)}>−</button>
                            <span>{qty}</span>
                            <button
                              onClick={() => addItem?.(item)}
                              className="text-green-600"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addItem?.(item);
                            }}
                            className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white border text-green-600 px-4 py-1 rounded shadow"
                          >
                            ADD
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>


    {totalItems > 0 && !isOrdering && (
  <div
    onClick={() => {
      if (isOrdering) return;

      setIsOrdering(true);
      localStorage.setItem("ORDER_IN_PROGRESS", "true");

      navigate("/cart");
    }}
    className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 flex justify-between items-center shadow-2xl cursor-pointer transition hover:brightness-110"
  >
    <div>
      <p className="font-semibold">
        {totalItems} item{totalItems > 1 ? "s" : ""}
      </p>
      <p className="text-sm opacity-90">
        Total: ރ{cartTotal}
      </p>
    </div>

    <div className="bg-white text-green-700 px-5 py-2 rounded-full font-bold text-sm shadow">
      VIEW CART →
    </div>
  </div>
)}

  </section>
);
}