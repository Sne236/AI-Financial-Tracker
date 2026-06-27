import React from "react";
import { Pie } from "react-chartjs-2";

const SpendingBreakdown = ({ expensesByCategory }) => {
  const totalExpenses = Object.values(expensesByCategory).reduce(
    (sum, amount) => sum + amount,
    0
  );

  const chartData = {
    labels: Object.keys(expensesByCategory),
    datasets: [
      {
        data: Object.values(expensesByCategory),
        backgroundColor: [
          "#A855F7",
          "#EC4899",
          "#FACC15",
          "#8B5CF6",
          "#FB7185",
          "#C084FC",
          "#FDE047",
          "#E879F9",
        ],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 12,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#374151",
          font: {
            size: 13,
            weight: "600",
          },
          padding: 20,
        },
      },
    },
    maintainAspectRatio: false,
    cutout: "45%",
  };

  return (
    <div
      className="rounded-3xl shadow-lg p-6"
      style={{
        background:
          "linear-gradient(135deg,#ffffff 0%,#FFF7FD 50%,#F5F3FF 100%)",
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-purple-700">
            Spending Breakdown
          </h2>

          <p className="text-gray-500 text-sm">
            Category-wise expense distribution
          </p>
        </div>

        <div
          className="rounded-2xl px-4 py-2"
          style={{
            background: "#FAE8FF",
          }}
        >
          <p className="text-xs text-gray-500">
            Total Expense
          </p>

          <p className="text-lg font-bold text-pink-600">
            ₹{totalExpenses.toLocaleString()}
          </p>
        </div>
      </div>

      <div
        style={{
          height: "340px",
        }}
      >
        {totalExpenses > 0 ? (
          <Pie
            data={chartData}
            options={chartOptions}
          />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div
              className="rounded-2xl p-8 text-center"
              style={{
                background: "#FFF7ED",
              }}
            >
              <div className="text-5xl mb-3">
                📊
              </div>

              <h3 className="font-bold text-lg text-gray-700">
                No Expense Data
              </h3>

              <p className="text-gray-500 mt-2">
                Add some expense transactions to
                visualize your spending.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpendingBreakdown;