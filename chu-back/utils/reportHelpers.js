export const sumByField = (items, field) => {
  return items.reduce((total, item) => total + (item[field] || 0), 0);
};

export const groupBy = (array, key) => {
  return array.reduce((result, current) => {
    const groupKey = current[key] || "Unknown";
    result[groupKey] = result[groupKey] || [];
    result[groupKey].push(current);
    return result;
  }, {});
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);
};

export const getMonthName = (date) => {
  return new Date(date).toLocaleString("default", { month: "long" });
};
