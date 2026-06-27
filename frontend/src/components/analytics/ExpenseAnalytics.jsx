import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import AIInsights from "./AIInsights";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);



const ExpenseAnalytics = ({ transactions }) => {

  const today = new Date();

  // Last 7 days labels
  const labels = [];
  const dailyExpenses = [];

  for (let i = 6; i >= 0; i--) {

    const date = new Date();
    date.setDate(today.getDate() - i);

    const label = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    labels.push(label);

    const total = transactions
      .filter((t) => {
        if (t.type !== "expense") return false;

        const tDate = new Date(t.date);

        return (
          tDate.getDate() === date.getDate() &&
          tDate.getMonth() === date.getMonth() &&
          tDate.getFullYear() === date.getFullYear()
        );
      })
      .reduce((sum, t) => sum + t.amount, 0);

    dailyExpenses.push(total);
  }

  const totalWeekExpense = dailyExpenses.reduce(
    (sum, amount) => sum + amount,
    0
  );

  const averageExpense = totalWeekExpense / 7;

  const highestExpense = Math.max(...dailyExpenses);

  const highestDay =
    labels[dailyExpenses.indexOf(highestExpense)];

    // Savings

const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0);

const savings = totalIncome - totalWeekExpense;

const savingsRate =
  totalIncome > 0
    ? ((savings / totalIncome) * 100).toFixed(1)
    : 0;

// Monthly Budget

const monthlyBudget = 30000;

const remainingBudget =
  monthlyBudget - totalWeekExpense;

const budgetUsed =
  ((totalWeekExpense / monthlyBudget) * 100).toFixed(1);

// Financial Health Score

let healthScore = 100;

if (budgetUsed > 100)
  healthScore -= 30;

if (savingsRate < 20)
  healthScore -= 20;

if (highestExpense > averageExpense * 2)
  healthScore -= 10;

healthScore = Math.max(0, healthScore);


 


  const chartData = {
    labels,
    datasets: [
      {
        label: "Daily Expense",
        data: dailyExpenses,
        backgroundColor: "#3B82F6",
        borderRadius: 8,
      },
    ],
  };

  // Expense By Category

const expensesByCategory = transactions
  .filter((t) => t.type === "expense")
  .reduce((acc, transaction) => {

    const categoryName =
      transaction.category?.name || "Uncategorized";

    if (!acc[categoryName]) {
      acc[categoryName] = 0;
    }

    acc[categoryName] += transaction.amount;

    return acc;

  }, {});





// Expense By Category

const categoryData = {
  labels: Object.keys(expensesByCategory),

  datasets: [
    {
      data: Object.values(expensesByCategory),

      backgroundColor: [
        "#3B82F6",
        "#10B981",
        "#F59E0B",
        "#EF4444",
        "#8B5CF6",
        "#06B6D4",
        "#EC4899",
      ],

      borderWidth: 1,
    },
  ],
};

  // const chartOptions = {
  //   responsive: true,
  //   plugins: {
  //     legend: {
  //       display: false,
  //     },
  //   },
  // };


  

  return (
    <div className="space-y-6">

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <p className="text-gray-500">Weekly Expense</p>
      <h2 className="text-3xl font-bold">
        ₹{totalWeekExpense.toLocaleString()}
      </h2>
    </div>
  </div>

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <p className="text-gray-500">Average / Day</p>
      <h2 className="text-3xl font-bold">
        ₹{averageExpense.toFixed(0)}
      </h2>
    </div>
  </div>

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <p className="text-gray-500">
        Highest Spending Day
      </p>
      <h2 className="text-3xl font-bold">
        {highestDay}
      </h2>
    </div>
  </div>

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <p className="text-gray-500">
        Savings Rate
      </p>
      <h2 className="text-3xl font-bold text-success">
        {savingsRate}%
      </h2>
    </div>
  </div>

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <p className="text-gray-500">
        Remaining Budget
      </p>
      <h2 className="text-3xl font-bold text-info">
        ₹{remainingBudget.toLocaleString()}
      </h2>
    </div>
  </div>

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <p className="text-gray-500">
        Financial Health
      </p>

      <progress
        className="progress progress-success w-full mt-3"
        value={healthScore}
        max="100"
      ></progress>

      <h2 className="text-2xl font-bold mt-2">
        {healthScore}/100
      </h2>

    </div>
  </div>

</div>
<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

  {/* Weekly Expense */}

  <div className="card bg-base-100 shadow-xl">

    <div className="card-body">

      <h2 className="card-title">
        Weekly Expense
      </h2>

      <div className="h-56">

        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
            },
          }}
        />

      </div>

    </div>

  </div>

  {/* Expense By Category */}

  <div className="card bg-base-100 shadow-xl">

    <div className="card-body">

      <h2 className="card-title">
        Expense By Category
      </h2>

      <div className="h-56">

        <Doughnut
          data={categoryData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
          }}
        />

      </div>

    </div>

  </div>

 

</div>

 <AIInsights />


    </div>
  );
};

export default ExpenseAnalytics;