// 1.Create an array of at least 6 procurement record
// objects with this structure:
// {
// id: number,
// dealerName: string,
// produceType: string,
// tonnageInKgs : number,
// costInUgx: number,
// procurementDate: Date object
// }

// Use the .map() method to create a new array where each record includes a new
// calculated property costPerKg (costInUgx ÷ tonnageInKgs). The new array should have
// objects with the original properties PLUS the new costPerKg property.

const procurementRecords = [
    
    {
        id: 1,
        dealerName: "Nouri Mustafa",
        produceType: "Coffee",
        tonnageInKgs: 500,
        costInUgx: 750000,
        procurementDate: new Date("2024-02-20")
    },
    {
        id: 2,
        dealerName: "Amina Ali",
        produceType: "Tea",
        tonnageInKgs: 800,
        costInUgx: 600000,
        procurementDate: new Date("2024-03-10")
    },
]
const updatedProcurementRecords = procurementRecords.map(record => {
    return {
        ...record,
        costPerKg: record.costInUgx / record.tonnageInKgs
    };

});
console.log(updatedProcurementRecords);

// Use the .filter() method to create a new array containing only procurement records
// where:
// tonnageInKgs >= 1000 (meeting the minimum requirement for individual dealers)
// Log the filtered array and its length

const filteredRecords = procurementRecords.filter(record => record.tonnageInKgs >= 1000);
console.log(filteredRecords);
console.log(`Number of records with tonnageInKgs >= 1000: ${filteredRecords.length}`);

// Use the .reduce() method to calculate:
// The total tonnage procured across all records
// The total cost (sum of all costInUgx values)
// Log both totals with appropriate labels using template literals

const totalTonnage = procurementRecords.reduce((acc, record) => acc + record.tonnageInKgs, 0);
const totalCost = procurementRecords.reduce((acc, record) => acc + record.costInUgx, 0);
console.log(`Total Tonnage Procured: ${totalTonnage} Kgs`);
console.log(`Total Cost of Procurement: UGX ${totalCost}`);


// Part B: Sets for Unique Data Management

// // 5. Create a function getUniqueDealers that:
// Takes an array of procurement records as a parameter
// Uses a Set to extract all unique dealer names
// Returns an array of unique dealer names (convert Set back to array)
// Call the function with your procurement data and log the result

function getUniqueDealers(records) {
    const dealerSet = new Set();
    records.forEach(record => dealerSet.add(record.dealerName));
    return Array.from(dealerSet);
}
const uniqueDealers = getUniqueDealers(procurementRecords);
console.log(uniqueDealers);

// 6. Create a Set called authorizedRoles and add these values: 'Manager' , 'Director' .
// Write a function isAuthorizedForProcurement that:
// Takes a userRole parameter
// Uses the .has() method to check if the role exists in the Set
// Part C: Maps for Price Management (30 marks)
// Returns a Boolean
// Test the function with different roles and log the results

const authorizedRoles = new Set(['Manager', 'Director']);
function isAuthorizedForProcurement(userRole) {
    return authorizedRoles.has(userRole);
}
console.log(isAuthorizedForProcurement('Manager')); // true
console.log(isAuthorizedForProcurement('Employee')); // false
console.log(isAuthorizedForProcurement('Director')); // true
console.log(isAuthorizedForProcurement('Intern')); // false

// Part C: Maps for Price Management
// 7. Create a Map called kglPriceList and set the following key-value pairs:
// 'Beans' → 5500
// 'Grain Maize' → 4800
// 'Cow peas' → 6000
// 'G-nuts' → 7200
// 'Soybeans' → 5800

const kglPriceList = new Map();
kglPriceList.set('Beans', 5500);
kglPriceList.set('Grain Maize', 4800);
kglPriceList.set('Cow peas', 6000);
kglPriceList.set('G-nuts', 7200);
kglPriceList.set('Soybeans', 5800);


// 8. Write a function calculateSaleTotal that:
// Takes two parameters: produceName (string) and tonnageInKgs (number)
// Uses the Map's .get() method to retrieve the price per kg for that produce
// If the produce doesn't exist in the Map, return "Price not found"
// Otherwise, return the total sale amount (price × tonnage)
// Test with multiple produce types

function calculateSaleTotal(produceName, tonnageInKgs) {
    const pricePerKg = kglPriceList.get(produceName);
    if (pricePerKg === undefined) {
        return "Price not found";
    } else {
        return pricePerKg * tonnageInKgs;
    }
}
console.log(calculateSaleTotal('Beans', 1000)); // 5500000

console.log(calculateSaleTotal('G-nuts', 500)); // 3600000

console.log(calculateSaleTotal('Rice', 700)); // Price not found

console.log(calculateSaleTotal('Soybeans', 1200)); // 6960000


// 9. Write code that:
// Uses a loop to iterate over your kglPriceList Map
// For each entry, logs: "Produce: [name], Price per Kg: [price] UgX"
// Calculates and logs the highest price in the Map using the .reduce() method on the
// Map values

for (const [produce, price] of kglPriceList) {
    console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
}

const pricesArray = Array.from(kglPriceList.values());
const highestPrice = pricesArray.reduce((max, price) => (price > max ? price : max), 0);
console.log(`Highest Price in the Map: ${highestPrice} UgX`);
