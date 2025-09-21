export async function getAllTransactions() {
  try {
    const res = await fetch(
      "http://localhost:5028/api/Transactions/GetAllTransactions",
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP error! Status ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching transactions: ", error);
    return [];
  }
}
