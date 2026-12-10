import { useState } from "react";
import "./FoodMenu.css";

const whatsappNumber = "919173917861";

const menuItems = [
  {
    id: 1,
    name: "Chicken Chilli",
    price: 120,
    image: "/Chiken-Chilli.png",
    description: "Spicy chicken with delicious Chinese flavours.",
  },
  {
    id: 2,
    name: "Egg Tufani Rice",
    price: 200,
    image: "/Egg-Tufani-Rice.png",
    description: "Delicious egg rice with our special flavours.",
  },
  {
    id: 3,
    name: "Kashmiri Rice",
    price: 170,
    image: "/Kashmiri-Rice.png",
    description: "A flavourful rice dish for food lovers.",
  },
  {
    id: 4,
    name: "White Mari Tikka",
    price: 150,
    image: "/White-Mari-Tikka.png",
    description: "Enjoy our delicious and flavourful special tikka.",
  },
  {
    id: 5,
    name: "Veg Manchurian",
    price: 80,
    image: "/Veg Manchurian.png",
    description: "Crispy vegetable balls tossed in Manchurian sauce.",
  },
  {
    id: 6,
    name: "Afghani Rice",
    price: 150,
    image: "Afghani-Rice.jpeg",
    description: "Stir-fried Rice with Mayo and spicy Schezwan sauce.",
  },
  {
    id: 7,
    name: "Red Mari Tikka",
    price: 150,
    image: "Red-Mari-Tikka.png",
    description: "Paneer tossed with capsicum, onions and chilli sauce.",
  },
  {
    id: 8,
    name: "Chicken Rice",
    price: 100,
    image: "Chicken-Rice.jpeg",
    description: "Wok-fried rice with chicken and spring onions.",
  },
];

function FoodCard({ item }) {
  const [quantity, setQuantity] = useState(1);
  const [imageFailed, setImageFailed] = useState(false);

  const total = item.price * quantity;
  const message = [
    "Hello Famous Chinese Corner 🍜",
    "",
    "I would like to order:",
    `${item.name} × ${quantity}`,
    `Total: ₹${total}`,
    "",
    "Please confirm my order.",
  ].join("\n");

  const orderUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <article className="fcc-menu-card">
      <div className="fcc-menu-photo">
        {imageFailed ? (
          <span>{item.name}</span>
        ) : (
          <img
            src={`${process.env.PUBLIC_URL}${item.image}`}
            alt={item.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}

        <span className="fcc-menu-price">₹{item.price}</span>
      </div>

      <div className="fcc-menu-body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>

        <div className="fcc-menu-quantity">
          <button
            type="button"
            disabled={quantity === 1}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            aria-label={`Decrease quantity for ${item.name}`}
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={() => setQuantity((current) => current + 1)}
            aria-label={`Increase quantity for ${item.name}`}
          >
            +
          </button>
        </div>

        <strong className="fcc-menu-total" aria-live="polite">
          Total: ₹{total}
        </strong>

        <a
          className="fcc-menu-order"
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function FoodMenu() {
  return (
    <section id="menu" className="fcc-menu" aria-labelledby="fcc-menu-title">
      <h2 id="fcc-menu-title">Our Special Dishes 🍜</h2>

      <div className="fcc-menu-grid">
        {menuItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
} 