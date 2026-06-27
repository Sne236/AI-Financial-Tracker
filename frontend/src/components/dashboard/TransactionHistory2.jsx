import React from "react";
import { Edit, Trash2, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { useTransactionStore } from "../../store/useTransactionStore.js";

const TransactionHistory = ({ transactions, onEdit }) => {
  const { deleteTransaction } = useTransactionStore();

  const handleDelete = async (id) => {
    if (window.confirm("Delete this transaction?")) {
      await deleteTransaction(id);
    }
  };

  return (
    <div
      className="rounded-3xl shadow-lg p-6"
      style={{
        background:
          "linear-gradient(135deg,#ffffff 0%,#FFF7FD 55%,#F5F3FF 100%)",
      }}
    >
      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-purple-700">
            Recent Transactions
          </h2>

          <p className="text-gray-500 text-sm">
            View, edit and manage your transactions
          </p>
        </div>

        <div
          className="px-4 py-2 rounded-2xl"
          style={{
            background: "#FAE8FF",
          }}
        >
          <p className="text-xs text-gray-500">
            Total
          </p>

          <p className="font-bold text-purple-700">
            {transactions.length}
          </p>
        </div>

      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-12">

          <div className="text-5xl mb-4">
            💸
          </div>

          <h3 className="text-xl font-bold text-gray-700">
            No Transactions
          </h3>

          <p className="text-gray-500 mt-2">
            Start by adding your first income or expense.
          </p>

        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="table">

            <thead>
              <tr className="text-gray-600">

                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="text-center">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>

              {transactions.map((transaction) => (
                <tr
                  key={transaction._id}
                  className="hover"
                  style={{
                    transition: "0.25s",
                  }}
                >

                  <td className="font-medium">
                    {new Date(transaction.date).toLocaleDateString()}
                  </td>

                  <td>
                    {transaction.description}
                  </td>

                  <td>
                    <span
                      className="px-3 py-1 rounded-full text-sm"
                      style={{
                        background: "#F3E8FF",
                        color: "#6D28D9",
                      }}
                    >
                      {transaction.category?.name}
                    </span>
                  </td>

                  <td
                    className={`font-bold ${
                      transaction.type === "income"
                        ? "text-purple-700"
                        : "text-pink-600"
                    }`}
                  >
                    ₹{transaction.amount.toLocaleString()}
                  </td>

                  <td>

                    {transaction.type === "income" ? (
                      <span
                        className="flex items-center gap-2"
                        style={{
                          color: "#7C3AED",
                        }}
                      >
                        <ArrowUpCircle size={18} />
                        Income
                      </span>
                    ) : (
                      <span
                        className="flex items-center gap-2"
                        style={{
                          color: "#EC4899",
                        }}
                      >
                        <ArrowDownCircle size={18} />
                        Expense
                      </span>
                    )}

                  </td>

                  <td>

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => onEdit(transaction)}
                        className="btn btn-sm btn-circle"
                        style={{
                          background: "#F3E8FF",
                          border: "none",
                        }}
                      >
                        <Edit
                          size={16}
                          color="#7C3AED"
                        />
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(transaction._id)
                        }
                        className="btn btn-sm btn-circle"
                        style={{
                          background: "#FCE7F3",
                          border: "none",
                        }}
                      >
                        <Trash2
                          size={16}
                          color="#EC4899"
                        />
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      )}
    </div>
  );
};

export default TransactionHistory;