import { merge } from "./merge";

const collection1 = [0, 3, 5];
const collection2 = [1, 4, 6];
const collection3 = [7, 2, 0];

console.log("collection_1:", collection1);
console.log("collection_2:", collection2);
console.log("collection_3:", collection3);
console.log("merged:", merge(collection1, collection2, collection3));
