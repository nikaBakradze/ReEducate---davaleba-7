// 1

class Triangle {
  constructor(a, b, c) {
    this.a = a;
    this.b = b;
    this.c = c;
  }

  getPerimeter() {
    return this.a + this.b + this.c;
  }
  getArea() {
    const s = this.getPerimeter() / 2;
    return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
  }
  isRightTriangle() {
    const sides = [this.a, this.b, this.c].sort((x, y) => x - y);
    return sides[0]**2 + sides[1]**2 === sides[2]**2;
  }
}
const t = new Triangle(3, 4, 5);
console.log(t.getPerimeter());
console.log(t.getArea());
console.log(t.isRightTriangle());



// 2

class Smartphone {
  constructor(brand, model, releaseYear) {
    this.brand = brand;
    this.model = model;
    this.releaseYear = releaseYear;
  }
}
class GamingPhone extends Smartphone {
  constructor(brand, model, releaseYear, gpuScore, batteryCapacity) {
    super(brand, model, releaseYear);
    this.gpuScore = gpuScore;
    this.batteryCapacity = batteryCapacity;
  }
  performanceIndex() {
    return this.gpuScore + this.batteryCapacity / 100;
  }
}

const phone = new GamingPhone("Asus", "ROG Phone 8", 2024, 1800, 6000);
console.log(phone.brand);
console.log(phone.performanceIndex());



// 3
class CryptoWallet {
  constructor() {
    this.balance = 0;
    this.history = [];
  }
  deposit(amount) {
    this.balance += amount;
    this.history.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("arasakmarisi balansi");
      return;
    }
    this.balance -= amount;
    this.history.push({ type: "withdraw", amount });
  }

  transfer(amount, toAddress) {
    this.withdraw(amount);
    this.history.push({ type: "transfer", amount, to: toAddress });
  }

  getHistory() {
    return this.history;
  }
}

const wallet = new CryptoWallet();
wallet.deposit(1.5);
wallet.withdraw(0.3);
console.log(wallet.balance);
console.log(wallet.getHistory());




// 4

class Wishlist {
  constructor() {
    this.items = [];
    this.nextID = 1;
  }

  addItem(name, price) {
    const item = { ID: this.nextID++, name, price };
    this.items.push(item);
    return item;
  }

  deleteItem(ID) {
    this.items = this.items.filter(item => item.ID !== ID);
  }

  updateItem(ID, newName, newPrice) {
    const item = this.items.find(item => item.ID === ID);
    if (item) {
      item.name = newName;
      item.price = newPrice;
    }
  }
}

const list = new Wishlist();
list.addItem("MacBook Pro", 2499);
list.addItem("Headphones", 350);
list.updateItem(1, "MacBook Air", 1299);
list.deleteItem(2);
console.log(list.items);



// 5

class Freelancer {
  constructor(name, hourlyRate) {
    this.name = name;
    this.hourlyRate = hourlyRate;
  }

  calculateEarnings(hoursWorked) {
    if (hoursWorked <= 160) {
      return hoursWorked * this.hourlyRate;
    }

    const regularPay  = 160 * this.hourlyRate;
    const overtimePay = (hoursWorked - 160) * this.hourlyRate * 1.5;

    return regularPay + overtimePay;
  }
}

const dev = new Freelancer("Giorgi", 25);
console.log(dev.calculateEarnings(160));
console.log(dev.calculateEarnings(180));