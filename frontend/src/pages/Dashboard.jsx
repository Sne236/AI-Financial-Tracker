import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore.js';
import { useTransactionStore } from '../store/useTransactionStore.js';
import { useCategoryStore } from '../store/useCategoryStore.js';
import { Loader } from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Download } from 'lucide-react';

// Refactored components
import MonthlySummary from '../components/dashboard/MonthlySummary2.jsx';
import SpendingBreakdown from '../components/dashboard/SpendingBreakdown2.jsx';
import TransactionHistory from '../components/dashboard/TransactionHistory2.jsx';
import CategoryTable from '../components/dashboard/CategoryTable2.jsx';
import TransactionForm from '../components/forms/TransactionForm.jsx';
import CategoryForm from '../components/forms/CategoryForm.jsx';
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart2.jsx';
import GoalsTracker from "../components/dashboard/GoalsTracker";
import BillsTracker from "../components/bills/BillsTracker";
import BillReminder from "../components/bills/BillReminder";
import ExpenseAnalytics from "../components/analytics/ExpenseAnalytics";

import { useBillStore } from "../store/useBillStore";
import { exportToPDF, exportToCSV } from '../utils/export.js';
import toast from 'react-hot-toast';

// Register the necessary Chart.js elements
ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const { authUser } = useAuthStore();
  const { transactions, fetchTransactions, isLoading: transactionsLoading } = useTransactionStore();
  const { categories, fetchCategories, isLoading: categoriesLoading } = useCategoryStore();
  const { fetchBills } = useBillStore();

  const [modalState, setModalState] = useState({
    type: null, // 'transaction' or 'category'
    data: null, // the data to edit, or null for a new entry
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("theme") === "dark"
);
  const [filterDate, setFilterDate] = useState(new Date().toISOString().slice(0, 7)); // 'YYYY-MM'

useEffect(() => {
  fetchTransactions();
  fetchCategories();
  fetchBills();
}, [fetchTransactions, fetchCategories, fetchBills]);

  useEffect(() => {
  const theme = darkMode ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}, [darkMode]);

  // Filter transactions based on the selected date
  const filteredTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.date).toISOString().slice(0, 7);
    return transactionDate === filterDate;
  });

  // Data processing for charts and summary
  const totalIncome = filteredTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netSavings = totalIncome - totalExpenses;

  const savingsRate =
  totalIncome > 0
    ? (netSavings / totalIncome) * 100
    : 0;

let financialScore = 0;

if (savingsRate >= 40) financialScore = 95;
else if (savingsRate >= 30) financialScore = 85;
else if (savingsRate >= 20) financialScore = 75;
else if (savingsRate >= 10) financialScore = 60;
else financialScore = 40;

 const [monthlyBudget, setMonthlyBudget] = useState(20000);
 

const remainingBudget = monthlyBudget - totalExpenses;

const budgetUsedPercentage =
  monthlyBudget > 0
    ? (totalExpenses / monthlyBudget) * 100
    : 0;

  const expensesByCategory = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, transaction) => {
      const categoryName = transaction.category?.name || 'Uncategorized';
      if (!acc[categoryName]) {
        acc[categoryName] = 0;
      }
      acc[categoryName] += transaction.amount;
      return acc;
    }, {});


    const highestCategoryEntry =
  Object.entries(expensesByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0];

const highestCategory =
  highestCategoryEntry?.[0] || "None";

const highestCategoryAmount =
  highestCategoryEntry?.[1] || 0;

const highestCategoryPercentage =
  totalExpenses > 0
    ? (
        (highestCategoryAmount / totalExpenses) *
        100
      ).toFixed(1)
    : 0;
  
  const closeModal = async () => {
    setModalState({ type: null, data: null });
  };

  const handleExportPDF = () => {
    const success = exportToPDF(filteredTransactions, null);
    if (success) {
      toast.success('PDF exported successfully!');
    }
  };

  const handleExportCSV = () => {
    const success = exportToCSV(filteredTransactions);
    if (success) {
      toast.success('CSV exported successfully!');
    }
  };
  
  if (transactionsLoading || categoriesLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="size-10 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col gap-6">

      <h2 className="text-3xl font-bold">Welcome back, {authUser?.name}!</h2>

      <div className="flex items-center gap-4 mb-6">
      <button
  className="btn btn-outline"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ " : "🌙 "}
</button>
        <div className="flex gap-2">
          <button className="btn btn-primary" onClick={() => setModalState({ type: 'transaction', data: null })}>
            Add Transaction
          </button>
          <button className="btn btn-secondary" onClick={() => setModalState({ type: 'category', data: null })}>
            Add Category
          </button>
        </div>

        <input 
          type="month"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="input input-bordered"
        />

        <div className="dropdown dropdown-end ml-auto">
          <label tabIndex={0} className="btn btn-ghost">
            <Download size={20} />
            Export
          </label>
          <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
            <li><a onClick={handleExportPDF}>Export as PDF</a></li>
            <li><a onClick={handleExportCSV}>Export as CSV</a></li>
          </ul>
        </div>
      </div>

      <div role="tablist" className="tabs tabs-bordered">
        <a role="tab" className={`tab ${activeTab === 'overview' ? 'tab-active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</a>
        <a role="tab" className={`tab ${activeTab === 'transactions' ? 'tab-active' : ''}`} onClick={() => setActiveTab('transactions')}>Transactions</a>
        <a role="tab" className={`tab ${activeTab === 'categories' ? 'tab-active' : ''}`} onClick={() => setActiveTab('categories')}>Categories</a>
        <a role="tab"  className={`tab ${activeTab === 'goals' ? 'tab-active' : ''}`} onClick={() => setActiveTab('goals')}>Goals & Planning</a>
        <a role="tab"className={`tab ${activeTab==="bills" ? "tab-active" : ""}`}onClick={()=>setActiveTab("bills")}>Bills & Subscriptions</a>
        <a role="tab"className={`tab ${activeTab === "analytics" ? "tab-active" : ""}`}onClick={() => setActiveTab("analytics")}>Analytics</a>
      </div>

     {activeTab === 'overview' && (
  <div className="flex flex-col gap-6">

    <MonthlySummary
      totalIncome={totalIncome}
      totalExpenses={totalExpenses}
      netSavings={netSavings}
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <h2 className="card-title">
        Financial Health Score
      </h2>

      <p className="text-5xl font-bold text-success">
        {financialScore}/100
      </p>

      <p>
        Savings Rate: {savingsRate.toFixed(1)}%
      </p>
    </div>
  </div>

  <div className="card bg-base-100 shadow-xl">
    <div className="card-body">
      <h2 className="card-title">
        Highest Spending Category
      </h2>

      <p className="text-3xl font-bold">
        {highestCategory}
      </p>

      <p>
        ₹{highestCategoryAmount}
      </p>

      <p>
        {highestCategoryPercentage}% of total expenses
      </p>
    </div>
  </div>

</div>

    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">

        <h2 className="card-title">
          Monthly Budget Tracker
        </h2>

        <input
          type="number"
          value={monthlyBudget}
          onChange={(e) => setMonthlyBudget(Number(e.target.value))}
          className="input input-bordered w-full"
          placeholder="Enter Monthly Budget"
        />

        <p className="text-lg font-semibold">
          Budget: ₹{monthlyBudget}
        </p>

        <p className="text-lg">
          Expenses: ₹{totalExpenses}
        </p>

        <p className="text-lg">
          Remaining: ₹{remainingBudget}
        </p>

        <progress
          className="progress progress-success w-full"
          value={budgetUsedPercentage}
          max="100"
        ></progress>

        <p>
          {budgetUsedPercentage.toFixed(1)}% Budget Used
        </p>

      </div>
    </div>


<BillReminder />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <SpendingBreakdown expensesByCategory={expensesByCategory} />
      <IncomeExpenseChart transactions={filteredTransactions} />
    </div>

  </div>
)}

      {activeTab === 'transactions' && (
        <TransactionHistory 
          transactions={filteredTransactions}
          categories={categories}
          onEdit={(t) => setModalState({ type: 'transaction', data: t })}
        />
      )}

      {activeTab === 'categories' && (
        <CategoryTable 
          categories={categories}
          onEdit={(c) => setModalState({ type: 'category', data: c })}
        />
      )}

      {activeTab === 'goals' && (
          <GoalsTracker 
          categories={categories}
          onEdit={(c) => setModalState({ type: 'goals', data: c })}
        />
        
      )}

      {activeTab==="bills" && (
    <BillsTracker/>
)}

{activeTab === "analytics" && (
  <ExpenseAnalytics
    transactions={filteredTransactions}
  />
)}

      {modalState.type === 'transaction' && (
        <dialog id="transaction_modal" className="modal modal-open">
          <div className="modal-box">
            <TransactionForm
              transaction={modalState.data}
              onClose={closeModal}
            />
          </div>
        </dialog>
      )}

      {modalState.type === 'category' && (
        <dialog id="category_modal" className="modal modal-open">
          <div className="modal-box">
            <CategoryForm
              category={modalState.data}
              onClose={closeModal}
            />
          </div>
        </dialog>
      )}

    </div>
  );
};

export default Dashboard;