export const formatPrice = (number) => {
  return new Intl.NumberFormat("us-US", {
    currency: "USD",
    style: "currency",
    currencyDisplay: "symbol",
  }).format(number);
};
