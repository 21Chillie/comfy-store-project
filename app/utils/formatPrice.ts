export default function formatPrice(number: number) {
  const valueInDollars = number / 100;
  const numberFormat = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return numberFormat.format(valueInDollars);
}
