const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },
};
////////////////////////OBJECT DESTRUCTURING////////////////////////////

const { name, categories: tags, openingHours: hours } = restaurant;
console.log(name, '\n', hours, '\n', tags);

////////////////////////DEFAULT VALUE DESTRUCTURING////////////////////////////
let { Menuu = [], starterMenu: Menu = [] } = restaurant;
console.log(Menuu, Menu);

//////////////////////SWITCHING VARIABLES IN OBJECT(MUTATING)///////////////
let A = 111;
let B = 999;

let OBJ = { A: 10, B: 20, c: 30 };

({ A, B } = OBJ);
console.log(A, B);

/////////////////////////////////////NESTED OBJECTS ///////////////////////////

let {
  openingHours: {
    fri: { open },
  },
} = restaurant;

console.log(open);

//////////////////////////////////////ARRAY DESTRUCTURING//////////////////////
const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];
let [main, , secondary] = restaurant.categories;
console.log(main, secondary);

///////////////////////ARRAY DESTRUCTURING////////////////
[main, secondary] = [secondary, main];
console.log(main, secondary);

/////////////////////////OR MANUALLY//////////////////////////////

let temp = main;
main = secondary;
secondary = temp;
console.log(main, secondary);

/////////////////RETURN 2 VALUES BY USING FN IN OBJECT/////////////
let [starter, mainu] = restaurant.order(2, 1);
console.log(starter, mainu);

//////////////////ARRAY DESTRUCTURING///////////////////////////
[mainu, starter] = [starter, mainu];

console.log(starter, mainu);

////////////////////NESTERD DESTRUCTURING/////////////////////
const nested = [5, 6, [7, 8]];
let [i, , [, k]] = nested;
console.log(i, k);
////////////////DEFAULT VALUES IN DESTRUCTURING ///////////

let [p, q, r] = [8, 9];
console.log(p, q, r); //r is undefined

let [s = 1, t = 1, u = 1] = [8, 9];
console.log(s, t, u); //8 9 1
