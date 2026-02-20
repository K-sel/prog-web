"use strict";
///---API-------------------------------------
const register = [
  {
    tableID: 0,
    orders: [
      {
        item: "coffee",
        qty: 3,
        price: 3.5,
      },
      {
        item: "salad",
        qty: 3,
        price: 8,
      },
      {
        item: "steak",
        qty: 3,
        price: 28,
      },
      {
        item: "ice cream",
        qty: 3,
        price: 5,
      },
    ],
  },
  {
    tableID: 1,
    orders: [
      {
        item: "coffee",
        qty: 2,
        price: 3.5,
      },
      {
        item: "salad",
        qty: 2,
        price: 8,
      },
      {
        item: "steak",
        qty: 2,
        price: 28,
      },
      {
        item: "ice cream",
        qty: 2,
        price: 5,
      },
    ],
  },
];

// Cette fonction doit calculer le sous-total pour UNE table.
const getSubtotal = function (table) {
  let subtotal = 0;
  for (let order of table.orders) {
    subtotal += order.price * order.qty;
  }
  return subtotal;
};

const calcPercentage = (num, percentage) => (num / 100) * percentage;
const splitTheBill = (total, persons) => total / persons;

const createBill = function (table) {
  const subtotal = Math.round(getSubtotal(table) / 0.05) * 0.05;
  const tax = Math.round(calcPercentage(subtotal, 8.1) / 0.1) * 0.1;
  const tip = Math.round(calcPercentage(subtotal, 10) / 0.1) * 0.1;
  const total = `CHF ${(
    Math.round((subtotal + tip + tax) / 0.05) * 0.05
  ).toFixed(2)}`;
  const splittedBill =
    Math.ceil(splitTheBill(total.split(" ")[1], 5) / 0.05) * 0.05;
  return {
    subtotal,
    tax,
    tip,
    total,
    splittedBill,
  };
};

register.forEach((table) => console.log(createBill(table)));
