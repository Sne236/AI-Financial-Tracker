import React from "react";
import { Edit, Trash2, Tag } from "lucide-react";
import { useCategoryStore } from "../../store/useCategoryStore.js";

const CategoryTable = ({ categories, onEdit }) => {
  const { deleteCategory } = useCategoryStore();

  const handleDelete = async (id) => {
    if (window.confirm("Delete this category?")) {
      await deleteCategory(id);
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
            Categories
          </h2>

          <p className="text-gray-500 text-sm">
            Manage your income and expense categories
          </p>
        </div>

        <div
          className="px-4 py-2 rounded-2xl"
          style={{
            background: "#FAE8FF",
          }}
        >
          <p className="text-xs text-gray-500">
            Total Categories
          </p>

          <p className="font-bold text-purple-700">
            {categories.length}
          </p>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-12">

          <div className="text-5xl mb-4">
            🏷️
          </div>

          <h3 className="text-xl font-bold text-gray-700">
            No Categories Found
          </h3>

          <p className="text-gray-500 mt-2">
            Create your first category to organize transactions.
          </p>

        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="table">

            <thead>
              <tr className="text-gray-600">
                <th>Name</th>
                <th>Type</th>
                <th className="text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>

              {categories.map((category) => (

                <tr
                  key={category._id}
                  className="hover"
                >

                  <td>

                    <div className="flex items-center gap-3">

                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background:
                            category.type === "income"
                              ? "#F3E8FF"
                              : "#FCE7F3",
                        }}
                      >
                        <Tag
                          size={18}
                          color={
                            category.type === "income"
                              ? "#7C3AED"
                              : "#EC4899"
                          }
                        />
                      </div>

                      <span className="font-semibold">
                        {category.name}
                      </span>

                    </div>

                  </td>

                  <td>

                    {category.type === "income" ? (

                      <span
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{
                          background: "#F3E8FF",
                          color: "#7C3AED",
                        }}
                      >
                        Income
                      </span>

                    ) : (

                      <span
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{
                          background: "#FCE7F3",
                          color: "#EC4899",
                        }}
                      >
                        Expense
                      </span>

                    )}

                  </td>

                  <td>

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => onEdit(category)}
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
                          handleDelete(category._id)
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

export default CategoryTable;