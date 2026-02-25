export const currency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

export const shortDate = (value) => {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
};
