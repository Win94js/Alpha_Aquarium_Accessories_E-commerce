export const formatCurrency = (value) => {
  const amount = Number(value) || 0;
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "MMK",
    maximumFractionDigits: 0
  });
};
