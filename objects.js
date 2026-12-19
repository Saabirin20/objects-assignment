// Ans1:
let student1 = {
    name: 'Ali',
    age: 19,
    major: 'computer application',
    grade: 'semester three'
};
console.log(student1);


// Ans2:
let car2 = {
    brand: 'Toyota',
    model: 'Corolla',
    color: 'Blue',
    year: 2023
};
console.log(car2.brand);
console.log(car2.model);


// Ans3:
let book3 = {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    pages: 180,
    genre: 'Fiction'
};
console.log(book3['title']);
console.log(book3['author']);


// Ans4:
let student4 = {
    name: 'Ali',
    age: 20,
    major: 'Computer Science',
    grade: 'B'
};
student4.age = 21;
student4.grade = 'A';
console.log(student4);


// Ans5:
let customer5 = {
    name: 'Hodan',
    phone: '0612345678',
    city: 'Mogadishu'
};
customer5['city'] = 'Hargeisa';
console.log(customer5);


// Ans6:
let student6 = {
    name: 'Amina',
    major: 'Data Science'
};
student6.nationality = 'Somali';
student6['phoneNumber'] = '0615555555';
console.log(student6);


// Ans7:
let student7 = {
    name: 'Ahmed',
    age: 22,
    major: 'Information Technology',
    greet: function () {
        console.log('Hello, my name is ' + this.name);
    }
};
student7.greet();


// Ans8:
let bankAccount8 = {
    holderName: 'Mohamed',
    balance: 2500,
    showBalance: function () {
        console.log(this.holderName + ' has a balance of ' + this.balance);
    }
};
bankAccount8.showBalance();


// Ans9:
let product9 = {
    name: 'Laptop',
    price: 750,
    quantity: 10,
    calculateTotal: function () {
        return this.price * this.quantity;
    }
};
console.log(product9.calculateTotal());


// Ans10:
let employee10 = {
    name: 'Fatima',
    position: 'Developer',
    department: 'IT',
    salary: 900
};
for (let key in employee10) {
    console.log(key + ': ' + employee10[key]);
}


// Ans11:
let student11 = {
    name: 'Hassan',
    age: 21,
    major: 'Computer Science',
    grade: 'A'
};
Object.keys(student11).forEach(function (key) {
    console.log(key);
});


// Ans12:
let student12 = {
    name: 'Maryan',
    age: 20,
    major: 'Data Science',
    grade: 'B'
};
Object.values(student12).forEach(function (value) {
    console.log(value);
});


// Ans13:
let product13 = {
    name: 'Phone',
    price: 350,
    category: 'Electronics',
    stock: 20
};
Object.entries(product13).forEach(function ([key, value]) {
    console.log(key + ': ' + value);
});


// Ans14:
let student14 = {
    name: 'Ahmed',
    age: 21,
    major: 'Computer Science',
    courses: ['JavaScript', 'Python', 'SQL']
};
console.log(student14.name);
for (let course of student14.courses) {
    console.log(course);
}


// Ans15:
let employee15 = {
    name: 'Hodan',
    position: 'Data Analyst',
    skills: ['Python', 'SQL', 'Excel', 'Power BI']
};
console.log(employee15.name);
for (let skill of employee15.skills) {
    console.log(skill);
}


// Ans16:
let restaurant16 = {
    name: 'Hodan Restaurant',
    location: 'Mogadishu',
    menu: ['Rice', 'Pasta', 'Chicken', 'Fish']
};
console.log(restaurant16.name);
console.log(restaurant16.menu[0]);
console.log(restaurant16.menu[restaurant16.menu.length - 1]);


// Ans17:
let student17 = {
    name: 'Amina',
    courses: ['Statistics', 'Python', 'Machine Learning', 'Database']
};
student17.courses.push('NLP');
student17.courses[3] = 'SQL';
console.log(student17);


// Ans18:
let student18 = {
    name: 'Abdullahi',
    address: {
        city: 'Mogadishu',
        district: 'Hodan',
        street: 'Makaar'
    }
};
console.log(student18.name);
console.log(student18.address.city);


// Ans19:
let customer19 = {
    name: 'Khadra',
    account: {
        accountNumber: 'ACC5001',
        accountType: 'Savings',
        balance: 3200
    }
};
console.log(customer19.name);
console.log(customer19.account.balance);


// Ans20:
let employee20 = {
    name: 'Hassan',
    position: 'IT Manager',
    contact: {
        phone: '0611122334',
        email: 'hassan@company.com'
    }
};
employee20.contact.phone = '0615556677';
console.log(employee20.contact);


// Ans21:
let student21 = {
    name: 'Mohamed',
    studentId: 'S001',
    courses: ['JavaScript', 'Database', 'Networking'],
    address: { city: 'Mogadishu', district: 'Wadajir' }
};
console.log(student21.name);
console.log(student21.courses[1]);
console.log(student21.address.city);


// Ans22:
let product22 = {
    name: 'Laptop',
    price: 900,
    features: ['8GB RAM', '256GB SSD', 'Core i5'],
    supplier: { name: 'SomTech', country: 'Somalia' }
};
console.log(product22.name);
console.log(product22.features);
console.log(product22.supplier.name);


// Ans23:
function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}
let ali23 = new Student('Ali', 20, 'Computer Science');
let amina23 = new Student('Amina', 22, 'Data Science');
console.log(ali23);
console.log(amina23);
console.log(ali23.name);
console.log(amina23.name);


// Ans24:
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    showInfo() {
        console.log('Brand: ' + this.brand + ', Year: ' + this.year);
    }
}
let car24a = new Car('Toyota', 2022);
let car24b = new Car('BMW', 2024);
car24a.showInfo();
car24b.showInfo();


// Ans25:
let jsonString25 = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
let student25 = JSON.parse(jsonString25);
console.log(student25.name);
console.log(student25.courses);
student25.university = 'Jamhuriya University';
let updatedJson25 = JSON.stringify(student25);
console.log(updatedJson25);