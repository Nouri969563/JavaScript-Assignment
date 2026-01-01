// Coursework 2: KGL Inventory Processing System

// Part A: Function Implementation

// 1. Create a file named kgl_functions.js . Write a function named
// calculateProcurementCost that:
// Takes two parameters: tonnageInKg and pricePerKg
// Returns the total cost (tonnage × price)
// Part B: Object Creation and Manipulation (35 marks)
// (15 marks)
// If either parameter is not a number or is less than 0, return the string "Invalid input"

function calculateProcurementCost(tonnageInKg, pricePerKg) {
    if (typeof tonnageInKg !== 'number' || typeof pricePerKg !== 'number' || tonnageInKg < 0 || pricePerKg < 0) {
        return "Invalid input";
    }
    return tonnageInKg * pricePerKg;
}

// 2. Write an arrow function named validateBuyerName that:
// Takes one parameter: buyerName
// Returns true if the name length is >= 2 and the name is not empty
// Returns false otherwise

const validateBuyerName = (buyerName) => {
    return typeof buyerName === 'string' && buyerName.length >= 2;
};

// 3. Create a function named checkUserAuthorization that:
// Takes one parameter: role
// Uses a switch statement to check the role
// Returns "procurement_and_sales" for 'Manager'
// Returns "sales_only" for 'Sales Agent'
// Returns "view_aggregations" for 'Director'
// Returns "unauthorized" for any other role

function checkUserAuthorization(role) {
    switch (role) {
        case 'Manager':
            return "procurement_and_sales";
        case 'Sales Agent':
            return "sales_only";
        case 'Director':
            return "view_aggregations";
        default:
            return "unauthorized";
    }
}

// Part B: Object Creation and Manipulation

// 4. Create a function createSalesRecord that takes four parameters ( produceName ,
// tonnage , buyerName , amountPaid ) and returns an object with the following structure:

// {
// id: // Generate a random number between 1000-9999
// produceName: // parameter value
// tonnageInKgs: // parameter value
// buyerName: // parameter value
// amountPaid: // parameter value
// saleDate: // current date using new Date()
// isCreditSale: false
// }

function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
    return {
        id: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
        produceName: produceName,
        tonnageInKgs: tonnage,
        buyerName: buyerName,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCreditSale: false

    };
}

// 5. Create a sales record object by calling your function with test data. Then:
// Add a new property branch with value "Maganjo" using dot notation
// Modify the isCreditSale property to true
// Add a dueDate property using bracket notation
// Use Object.keys() to get all property names and log them

let salesRecord = createSalesRecord("Apples", 500, "John Doe", 1500);
salesRecord.branch = "Maganjo";
salesRecord.isCreditSale = true;
salesRecord['dueDate'] = new Date(new Date().setDate(new Date().getDate() + 30)); // due date 30 days from now

console.log(Object.keys(salesRecord));

//Part C: Loop Implementation and Data Processing
//7. Create an array of daily procurement tonnages for a week:

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

// Write code using a traditional for loop that:
// Calculates the total tonnage for the week
// Calculates the average daily tonnage
// Logs both results

let totalTonnage = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
    totalTonnage += weeklyTonnage[i];
}
let averageTonnage = totalTonnage / weeklyTonnage.length;
console.log("Total Tonnage for the week: " + totalTonnage);
console.log("Average Daily Tonnage: " + averageTonnage);

// 8. Create an array of sales records (use your createSalesRecord function to create at least 5
// records with varying data). Write code using a for...of loop that:
// Counts how many credit sales exist ( isCreditSale === true )
// Uses the continue statement to skip non-credit sales
// Logs "Total credit sales: [count]"

let salesRecords = [
    createSalesRecord("Bananas", 300, "Alice", 900),
    createSalesRecord("Oranges", 400, "Bob", 1200),
    createSalesRecord("Grapes", 250, "Charlie", 750),
    createSalesRecord("Mangoes", 500, "David", 1500),
    createSalesRecord("Pineapples", 350, "Eve", 1050)
];
// Manually set some sales to be credit sales for testing
salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;
let creditSalesCount = 0;
for (let record of salesRecords) {
    if (!record.isCreditSale) {
        continue;
    }
    creditSalesCount++;
}
console.log("Total credit sales: " + creditSalesCount);

// 9. Simulate a stock check: Create an inventory array:
let inventory = [
{name: 'Beans', tonnage: 500},
{name: 'Maize', tonnage: 0},
{name: 'G-nuts', tonnage: 300}
];

// Use a for loop with a break statement to:
// Search for the first item with tonnage === 0
// When found, log "Manager Alert: [produce name] is out of stock" and exit the loop
// immediately

for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].tonnage === 0) {
        console.log("Manager Alert: " + inventory[i].name + " is out of stock");
        break;
    }
}

