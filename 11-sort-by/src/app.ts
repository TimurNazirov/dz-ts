import sortBy from "sort-by";

interface Student {
  name: string;
  score: number;
}

const students: Student[] = [
  { name: "Daria", score: 100 },
  { name: "Anton", score: 85 },
  { name: "Maria", score: 90 },
];

students.sort(sortBy("name", "score"));

console.log("Результат:", students);
