import StylishCard from "./StylishCard";

export default function Home() {
  const cards = [
    { title: "Track Expenses", description: "Monitor your day-to-day transactions easily." },
    { title: "Analytics", description: "View charts & insights for your spending." },
    { title: "Budgeting", description: "Plan your budget and follow it efficiently." },
    { title: "Secure Storage", description: "Your data is safe and encrypted." },
  ];

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <div className="w-full h-[300px] bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl font-bold drop-shadow-lg">Welcome to Expense Tracker</h1>
        <p className="text-lg mt-2 opacity-90">Manage your spending with ease</p>
      </div>

      {/* CARDS */}
      <div className="p-10">
        <h2 className="text-3xl font-bold mb-6">Features</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {cards.map((item, index) => (
            <StylishCard key={index} title={item.title} description={item.description} />
          ))}
        </div>
      </div>
    </div>
  );
}
