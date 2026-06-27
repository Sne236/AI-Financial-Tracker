
import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import BillCard from "./BillCard";
import BillForm from "./BillForm";
import { useBillStore } from "../../store/useBillStore";

const BillsTracker = () => {
  const {
    bills,
    fetchBills,
    createBill,
    updateBill,
  } = useBillStore();

  const [showModal, setShowModal] = useState(false);
  const [editingBill, setEditingBill] = useState(null);

  useEffect(() => {
    fetchBills();
  }, []);

  const saveBill = async (billData) => {
    if (editingBill) {
      await updateBill(editingBill._id, billData);
    } else {
      await createBill(billData);
    }

    setEditingBill(null);
    setShowModal(false);
  };

  const handleAddBill = () => {
    setEditingBill(null);
    setShowModal(true);
  };

  const handleEditBill = (bill) => {
    setEditingBill(bill);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-3xl font-bold">
            Bills & Subscriptions
          </h2>

          <p className="text-gray-500">
            Manage recurring monthly and yearly payments
          </p>
        </div>

        <button
          className="btn btn-primary gap-2"
          onClick={handleAddBill}
        >
          <Plus size={18} />
          Add Bill
        </button>

      </div>

      {bills.length === 0 ? (

        <div className="bg-base-100 rounded-2xl shadow-lg p-16 text-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/2913/2913465.png"
            alt="Bills"
            className="w-28 mx-auto mb-5"
          />

          <h2 className="text-2xl font-bold">
            No Bills Added
          </h2>

          <p className="text-gray-500 mt-2">
            Start tracking your subscriptions and monthly bills.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {bills.map((bill) => (
            <BillCard
              key={bill._id}
              bill={bill}
              onEdit={handleEditBill}
            />
          ))}

        </div>

      )}

      {showModal && (

        <dialog className="modal modal-open">

          <div className="modal-box">

            <BillForm
              bill={editingBill}
              onSave={saveBill}
            />

            <div className="modal-action">

              <button
                className="btn"
                onClick={() => {
                  setShowModal(false);
                  setEditingBill(null);
                }}
              >
                Cancel
              </button>

            </div>

          </div>

        </dialog>

      )}

    </div>
  );
};

export default BillsTracker;

