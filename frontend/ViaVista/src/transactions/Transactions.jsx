import { useState } from "react";
import { getAllTransactions } from "../payment/apiTransactions";
import { useLoaderData } from "react-router-dom";
import { format } from "date-fns";

export default function Transactions() {
  const [transactions] = useState(useLoaderData());

  return (
    <div className="bg-[#ecf3fa] min-h-screen py-6">
      <div className="max-w-[75rem] mx-auto">
        <h1 className="text-2xl font-bold text-[#0464e3] mb-6">Transactions</h1>

        <div className="grid grid-cols-5 font-semibold border-b pb-2 text-[#0464e3]">
          <p>Date</p>
          <p>Description</p>
          <p>Amount</p>
          <p>Status</p>
          <p>User</p>
        </div>

        {transactions.map((t) => (
          <div
            key={t.transactionID}
            className="grid grid-cols-5 py-2 border-b text-gray-700"
          >
            <p>{format(new Date(t.transactionDate), "dd.MM.yyyy HH:mm")}</p>
            <p>{t.description}</p>
            <p>{t.totalPrice} $</p>
            <p
              className={
                t.status === "succeeded" ? "text-green-600" : "text-red-600"
              }
            >
              {t.status}
            </p>
            <p>{t.user}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function loader() {
  return await getAllTransactions();
}
