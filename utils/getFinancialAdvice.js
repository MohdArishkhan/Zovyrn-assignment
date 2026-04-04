// utils/getFinancialAdvice.js
const getFinancialAdvice = async (totalBudget, totalIncome, totalSpend) => {
  try {
    const response = await fetch("/api/financial-advice", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        totalBudget,
        totalIncome,
        totalSpend,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return "Rate limit reached. Please wait a minute and try again.";
      }

      return "Sorry, I couldn't fetch the financial advice at this moment. Please try again later.";
    }

    const data = await response.json();
    return data.advice;
  } catch (error) {
    console.error("Error fetching financial advice:", error);
    return "Sorry, I couldn't fetch the financial advice at this moment. Please try again later.";
  }
};

export default getFinancialAdvice;
