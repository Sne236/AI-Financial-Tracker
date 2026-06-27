import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const IncomeExpenseChart = ({ transactions }) => {
  const totals = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === "income") {
        acc.income += transaction.amount;
      } else {
        acc.expense += transaction.amount;
      }
      return acc;
    },
    { income: 0, expense: 0 }
  );

  const savings = totals.income - totals.expense;

  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Amount (₹)",
        data: [totals.income, totals.expense],
        backgroundColor: [
          "#A855F7",
          "#EC4899",
        ],
        borderRadius: 12,
        borderSkipped: false,
        barThickness: 55,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#111827",
        bodyColor: "#374151",
        borderColor: "#E5E7EB",
        borderWidth: 1,
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#6B7280",
          font: {
            weight: "600",
          },
        },
      },

      y: {
        beginAtZero: true,

        ticks: {
          color: "#6B7280",
        },

        grid: {
          color: "#F3F4F6",
        },
      },
    },
  };

  return (
    <div
      className="rounded-3xl shadow-lg p-6"
      style={{
        background:
          "linear-gradient(135deg,#ffffff 0%,#FDF4FF 50%,#F5F3FF 100%)",
      }}
    >
      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-purple-700">
            Income vs Expense
          </h2>

          <p className="text-gray-500 text-sm">
            Monthly financial comparison
          </p>
        </div>

        <div
          className="rounded-2xl px-4 py-2"
          style={{
            background: "#FEF9C3",
          }}
        >
          <p className="text-xs text-gray-500">
            Net Savings
          </p>

          <p
            className={`font-bold text-lg ${
              savings >= 0 ? "text-purple-700" : "text-pink-600"
            }`}
          >
            ₹{savings.toLocaleString()}
          </p>
        </div>

      </div>

      <div
        style={{
          height: "320px",
        }}
      >
        <Bar
          data={data}
          options={options}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">

        <div
          className="rounded-2xl p-4"
          style={{
            background: "#F3E8FF",
          }}
        >
          <p className="text-sm text-gray-500">
            Total Income
          </p>

          <h3 className="text-2xl font-bold text-purple-700">
            ₹{totals.income.toLocaleString()}
          </h3>
        </div>

        <div
          className="rounded-2xl p-4"
          style={{
            background: "#FCE7F3",
          }}
        >
          <p className="text-sm text-gray-500">
            Total Expense
          </p>

          <h3 className="text-2xl font-bold text-pink-600">
            ₹{totals.expense.toLocaleString()}
          </h3>
        </div>

      </div>

    </div>
  );
};

export default IncomeExpenseChart;