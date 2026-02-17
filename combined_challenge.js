/*
Task 10.1: Create a Bank Account object with the following:
 Properties: accountNumber, accountHolder, balance
 Methods: deposit(amount), withdraw(amount), getBalance(), getStatement()
 Use closures to make balance private
 Implement proper validation
*/

function createBankAccount(holderName, initialBalance = 0) {
  // --- PRIVATE STATE (The Closure) ---
  // These variables are hidden inside this function's scope.
  // They are NOT accessible directly via 'account.balance'.
  let _balance = initialBalance;
  let _transactions = []; // To generate a real statement

  // Helper: Generate a random account number (mock logic)
  const _accountNumber = Math.floor(Math.random() * 1000000000);

  // Helper: Format currency (shows attention to UI detail)
  const formatMoney = (amt) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amt);

  // Record initial deposit if any
  if (initialBalance > 0) {
    _transactions.push({
      type: "Initial",
      amount: initialBalance,
      date: new Date(),
    });
  }

  // --- PUBLIC INTERFACE ---
  // We return an object containing ONLY the methods we want to expose.
  return {
    // Getter for read-only properties
    get accountDetails() {
      return { holder: holderName, accNum: _accountNumber };
    },

    getBalance: function () {
      return formatMoney(_balance);
    },

    deposit: function (amount) {
      // 1. Input Validation (Crucial for Mid-Level)
      if (typeof amount !== "number" || amount <= 0) {
        console.error("❌ Error: Deposit amount must be a positive number.");
        return;
      }

      // 2. Update State
      _balance += amount;

      // 3. Update History
      _transactions.push({ type: "Credit", amount: amount, date: new Date() });

      console.log(
        `✅ Deposited ${formatMoney(amount)}. New Balance: ${formatMoney(_balance)}`,
      );
    },

    withdraw: function (amount) {
      // 1. Input Validation
      if (typeof amount !== "number" || amount <= 0) {
        console.error("❌ Error: Withdrawal amount must be a positive number.");
        return;
      }

      // 2. Business Logic Validation
      if (amount > _balance) {
        console.error(
          `❌ Error: Insufficient funds. Current Balance: ${formatMoney(_balance)}`,
        );
        return;
      }

      _balance -= amount;
      _transactions.push({ type: "Debit ", amount: amount, date: new Date() });

      console.log(
        `✅ Withdrew ${formatMoney(amount)}. Remaining: ${formatMoney(_balance)}`,
      );
    },

    getStatement: function () {
      console.log(`\n📜 Statement for ${holderName} (Acc: ${_accountNumber})`);
      console.log("------------------------------------------------");

      const formattedHistory = _transactions.map((t) => ({
        Type: t.type,
        Amount: formatMoney(t.amount),
        Time: t.date.toLocaleTimeString(),
      }));

      console.table(formattedHistory);
      console.log(`Assuming Final Balance: ${formatMoney(_balance)}`);
      console.log("------------------------------------------------\n");
    },
  };
}

// --- TEST DRIVE ---
const myAccount = createBankAccount("Sk", 5000);

console.log("Attempting direct access:", myAccount._balance);

myAccount.deposit(2000);
myAccount.withdraw(1500);
myAccount.withdraw(99999);
myAccount.getStatement();
//====================================================================================

/*
Task 10.2: Create an array of products with properties: id, name, price, category. Implement
the following:
 Function to filter products by category

 Function to find products within a price range
 Function to calculate total value of all products
 Function to get the most expensive product
 Use appropriate array methods
*/
const products = [
  { id: 101, name: "MacBook Pro", price: 150000, category: "Electronics" },
  { id: 102, name: "Nike Air Max", price: 12000, category: "Footwear" },
  { id: 103, name: "Samsung S24", price: 80000, category: "Electronics" },
  { id: 104, name: "Levis Jeans", price: 4500, category: "Apparel" },
  { id: 105, name: "Sony XM5", price: 25000, category: "Electronics" },
];

// 1. Filter by Category (Clean one-liner)
const getProductsByCategory = (items, category) =>
  items.filter((product) => product.category === category);

// 2. Filter by Price Range (Readable logic)
const getProductsByPrice = (items, min, max) =>
  items.filter((product) => product.price >= min && product.price <= max);

// 3. Calculate Total Value (Standard Reduce pattern)
const getTotalValue = (items) =>
  items.reduce((total, product) => total + product.price, 0);

// 4. Get Most Expensive
const getMostExpensive = (items) => {
  if (items.length === 0) return null;

  return items.reduce(
    (max, product) => (product.price > max.price ? product : max),
    items[0],
  );
};

console.log("Electronics:", getProductsByCategory(products, "Electronics"));
console.log("Budget (5k-20k):", getProductsByPrice(products, 5000, 20000));
console.log("Total Inventory Value:", getTotalValue(products));
console.log("Most Expensive Item:", getMostExpensive(products));
//==================================================================================
/*
Task 10.3: Create a Student Management System:
 Array of student objects with: id, name, marks (array of subjects)
 Calculate average marks for each student using map() and reduce()
 Filter students with average &gt; 75
 Find the topper student
 Generate a report card for each student
*/
const students = [
  { id: 1, name: "Alice", marks: [85, 92, 78, 90, 88] },
  { id: 2, name: "Bob", marks: [60, 58, 65, 55, 70] },
  { id: 3, name: "Charlie", marks: [95, 98, 96, 92, 99] },
  { id: 4, name: "Dave", marks: [76, 74, 80, 75, 78] },
  { id: 5, name: "Eve", marks: [] },
];

// --- 1. HELPER: Calculate Average (Reusable logic) ---
const calculateAvg = (marks) => {
  if (!marks || marks.length === 0) return 0;
  const total = marks.reduce((sum, score) => sum + score, 0);
  return parseFloat((total / marks.length).toFixed(2));
};

// --- 2. CORE LOGIC: Process Data
// We map first to "enrich" the objects with the average.
// This avoids recalculating the average inside every filter/sort/reduce later.
const processedStudents = students.map((student) => ({
  ...student,
  average: calculateAvg(student.marks),
  status: calculateAvg(student.marks) >= 40 ? "Pass" : "Fail",
}));

// --- 3. FILTER: High Achievers (> 75%) ---
const distinctionStudents = processedStudents.filter((s) => s.average > 75);

// --- 4. FIND: The Topper (O(n) using Reduce) ---
const topper = processedStudents.reduce(
  (prev, current) => (current.average > prev.average ? current : prev),
  processedStudents[0],
);

// --- 5. REPORT: Generate Report Card ---
function generateReport(studentList) {
  console.log("\n📊 CLASS REPORT CARD");
  console.log("=========================================");

  // Console.table is the "Pro" way to visualize array of objects
  const reportData = studentList.map((s) => ({
    ID: s.id,
    Name: s.name,
    "Average %": s.average + "%",
    Grade: s.average > 75 ? "A+" : s.average > 60 ? "A" : "B",
    Status: s.status,
  }));

  console.table(reportData);

  console.log("-----------------------------------------");
  console.log(`🏆 Class Topper: ${topper.name} (${topper.average}%)`);
  console.log("=========================================\n");
}

// --- EXECUTION ---
generateReport(processedStudents);
console.log(
  "High Achievers List:",
  distinctionStudents.map((s) => s.name),
);
