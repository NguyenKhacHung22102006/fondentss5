// Định nghĩa class
class Vehicle {
    constructor(name, year, company) {
        this.name = name;       
        this.year = year;       
        this.company = company; 
    }
}

// Tạo 2 đối tượng
let vehicle1 = new Vehicle("SH 160 ABS", 2024, "Honda");
let vehicle2 = new Vehicle("Camry", 2022, "Toyota");

// In thông tin
console.log("Thông tin phương tiện 1:");
console.log("Tên:", vehicle1.name);
console.log("Năm sản xuất:", vehicle1.year);
console.log("Hãng xe:", vehicle1.company);

console.log("\nThông tin phương tiện 2:");
console.log("Tên:", vehicle2.name);
console.log("Năm sản xuất:", vehicle2.year);
console.log("Hãng xe:", vehicle2.company);
