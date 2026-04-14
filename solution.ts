type InputType = string | number | boolean;
const formatValue = (input: InputType): InputType => {
  if (typeof input === "string") {
    return input.toLocaleUpperCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else if (typeof input === "boolean") {
    return !input;
  } else {
    return "Invalid input";
  }
};



type lengthInput = string | Array<any>;
const getLength = (input: lengthInput): number | undefined => {
  if (Array.isArray(input)) {
    return input.length;
  } else if (typeof input === "string") {
    return input.length;
  } else {
    return 0;
  }
};



class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() : string{
    return (`Name: ${this.name}, Age: ${this.age}`);
  }
}




type Item = {
  title: string;
  rating: number;
}
function filterByRating(list: Item[]) : Item[]{
  return list.filter((item: Item) => {
    return item.rating >= 4
  })
}




type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}
const filterActiveUsers = (users : User[]):User[] =>{
  return users.filter((user: User)=>{
    return user.isActive
  })
}




interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
function printBookDetails (myBook: Book): void{
  console.log (`Title: ${myBook.title}, Author: ${myBook.author}, Published: ${myBook.publishedYear}, Available: ${myBook.isAvailable? 'Yes':'No'}`)
}



type Value = string | number;
function getUniqueValues(arr1: Value[], arr2: Value[]): Value[]{
  const combined = [...arr1, ...arr2];

  return combined.filter((item, index) => {
    return combined.indexOf(item) === index;
  });
}



interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}
const calculateTotalPrice = (products: Product[]): number => {
  return products.reduce((accumulator, product) => {
    const basePrice = product.price * product.quantity;
    const discountAmount = product.discount ? (basePrice * product.discount) / 100 : 0;
    return accumulator + (basePrice - discountAmount);
  }, 0);
};