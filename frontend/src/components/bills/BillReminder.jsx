
import React from "react";
import { Bell, AlertCircle } from "lucide-react";
import { useBillStore } from "../../store/useBillStore";

const BillReminder = () => {
  const { bills } = useBillStore();

  const today = new Date().getDate();

  const reminders = bills
    .filter((bill) => bill.status === "Pending")
    .map((bill) => {
      const diff = bill.dueDate - today;

      let label = "";
      let badge = "";
      let priority = 5;

      if (diff < 0) {
        label = `Overdue by ${Math.abs(diff)} day${
          Math.abs(diff) > 1 ? "s" : ""
        }`;
        badge = "badge-error";
        priority = 1;
      } else if (diff === 0) {
        label = "Due Today";
        badge = "badge-error";
        priority = 2;
      } else if (diff === 1) {
        label = "Due Tomorrow";
        badge = "badge-warning";
        priority = 3;
      } else if (diff <= 7) {
        label = `Due in ${diff} days`;
        badge = "badge-info";
        priority = 4;
      } else {
        return null;
      }

      return {
        ...bill,
        diff,
        label,
        badge,
        priority,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.priority - b.priority);

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">

        <h2 className="card-title">
          <Bell size={22} />
          Upcoming Bills
        </h2>

        {reminders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="mx-auto mb-3" />
            No bills due in the next 7 days 🎉
          </div>
        ) : (
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

  {reminders.slice(0, 4).map((bill) => (

    <div
      key={bill._id}
      className="border border-base-300 rounded-xl p-3 flex flex-col gap-2 bg-base-100"
    >

      <div className="flex justify-between items-start">

        <div>

          <h3 className="font-semibold text-base-content">
            {bill.name}
          </h3>

          <p className="text-sm text-base-content/70">
            ₹{bill.amount.toLocaleString()}
          </p>

        </div>

        <span className={`badge ${bill.badge}`}>
          {bill.label}
        </span>

      </div>

    </div>

  ))}

</div>
        )}

      </div>
    </div>
  );
};

export default BillReminder;

