import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";

const MonthlySummary = ({
  totalIncome,
  totalExpenses,
  netSavings,
}) => {

  const cards = [
    {
      title: "Total Income",
      value: totalIncome,
      icon: <ArrowUpCircle size={28} />,
      bg: "from-purple-500 to-violet-600",
      text: "Income received this month",
    },
    {
      title: "Total Expenses",
      value: totalExpenses,
      icon: <ArrowDownCircle size={28} />,
      bg: "from-pink-500 to-rose-500",
      text: "Money spent this month",
    },
    {
      title: "Net Savings",
      value: netSavings,
      icon: <Wallet size={28} />,
      bg:
        netSavings >= 0
          ? "from-yellow-400 to-amber-400"
          : "from-red-400 to-red-500",
      text:
        netSavings >= 0
          ? "You're saving well"
          : "Expenses exceeded income",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {cards.map((card) => (

        <div
          key={card.title}
          className={`bg-gradient-to-r ${card.bg}
          rounded-3xl
          shadow-lg
          hover:shadow-2xl
          hover:-translate-y-1
          transition-all
          duration-300
          text-white
          p-6`}
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm opacity-90">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">

                ₹{card.value.toLocaleString()}

              </h2>

              <p className="text-xs opacity-80 mt-3">

                {card.text}

              </p>

            </div>

            <div className="bg-white/20 rounded-full p-4">

              {card.icon}

            </div>

          </div>

        </div>

      ))}

    </div>
  );
};

export default MonthlySummary;