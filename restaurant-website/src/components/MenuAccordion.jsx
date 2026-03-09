import { useState } from "react";

const menu = [
  { title: "Recommended", items: ["Chicken Biryani", "Mutton Biryani"] },
  { title: "Veg Pizza", items: ["Margherita", "Farmhouse"] },
  { title: "Beverages", items: ["Coke", "Sprite"] }
];

export default function MenuAccordion() {
  const [open, setOpen] = useState(null);

  return (
    <>
      {menu.map((section, i) => (
        <div key={i} className="border-b">
          <button
            className="w-full flex justify-between py-4 font-semibold"
            onClick={() => setOpen(open === i ? null : i)}
          >
            {section.title}
            <span>{open === i ? "−" : "+"}</span>
          </button>

          {open === i && (
            <ul className="pl-4 pb-4 text-gray-600">
              {section.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}
