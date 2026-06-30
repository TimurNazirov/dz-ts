import sortBy from "sort-by";
const students = [
    { name: "Daria", score: 100 },
    { name: "Anton", score: 85 },
    { name: "Maria", score: 90 },
];
students.sort(sortBy("name", "score"));
console.log("Результат:", students);
//# sourceMappingURL=app.js.map