const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Generate data for the last month (30 days)
const currentDate = new Date();
const lastMonth = currentDate.getMonth() === 0 ? 12 : currentDate.getMonth();
const lastMonthYear = lastMonth === 12 ? currentDate.getFullYear() - 1 : currentDate.getFullYear();
const daysInLastMonth = new Date(lastMonthYear, lastMonth, 0).getDate();

const mockSalesData = [];
for (let i = 1; i <= daysInLastMonth; i++) {
  const date = formatDate(new Date(lastMonthYear, lastMonth - 1, i));
  const totalSales = Math.floor(Math.random() * 48500) + 1200; // Generate random sales between 1200 and 50000
  const numOrders = Math.floor(Math.random() * 30) + 5; // Generate random number of orders between 5 and 35
  mockSalesData.push({ date, totalSales, numOrders });
}

export const SALES_DATA = mockSalesData;
