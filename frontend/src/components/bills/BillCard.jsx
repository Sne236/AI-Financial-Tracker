
import React from "react";
import {
  Pencil,
  Trash2,
  Calendar,
  IndianRupee,
  Repeat,
} from "lucide-react";
import { useBillStore } from "../../store/useBillStore";

const BillCard = ({ bill, onEdit }) => {
  const { deleteBill } = useBillStore();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Delete this bill?"
    );

    if (!confirmDelete) return;

    await deleteBill(bill._id);
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all">

      <div className="card-body">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="card-title">
              {bill.name}
            </h2>

            <p className="text-sm text-gray-500">
              {bill.category}
            </p>

          </div>

          <div className="flex gap-2">

            <button
              className="btn btn-circle btn-sm btn-warning"
              onClick={() => onEdit(bill)}
            >
              <Pencil size={16} />
            </button>

            <button
              className="btn btn-circle btn-sm btn-error"
              onClick={handleDelete}
            >
              <Trash2 size={16} />
            </button>

          </div>

        </div>

        <div className="divider"></div>

        <div className="space-y-3">

          <div className="flex justify-between">

            <span className="flex items-center gap-2">
              <IndianRupee size={18} />
              Amount
            </span>

            <span className="font-bold">
              ₹{bill.amount.toLocaleString()}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="flex items-center gap-2">
              <Calendar size={18} />
              Due Date
            </span>

            <span>{bill.dueDate}</span>

          </div>

          <div className="flex justify-between">

            <span className="flex items-center gap-2">
              <Repeat size={18} />
              Frequency
            </span>

            <span>{bill.frequency}</span>

          </div>

          <div className="flex justify-between">

            <span>Status</span>

            <span
              className={`badge ${
                bill.status === "Paid"
                  ? "badge-success"
                  : "badge-error"
              }`}
            >
              {bill.status}
            </span>

          </div>

          <div className="flex justify-between">

            <span>Auto Renew</span>

            <span
              className={`badge ${
                bill.autoRenew
                  ? "badge-primary"
                  : "badge-neutral"
              }`}
            >
              {bill.autoRenew ? "Yes" : "No"}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default BillCard;

