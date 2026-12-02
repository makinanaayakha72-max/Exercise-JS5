// TODO: Create a multiline string using template literals
const name = "Thandi";
const courses = ["Biology", "Chemistry"];

const report = `
Student Report
==============
Name: ${name}
Courses: ${courses.length}
${courses.map((course, i) => `  ${i + 1}. ${course}`).join("\n")}
`.trim();

console.log(report);

// TODO: Create a function that uses template literals for HTML generation
const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
  );

const renderStudentCard = ({ name, age, grade, courses = [] }) => `
  <div class="card">
    <h2>${escapeHtml(name)}</h2>
    <p>Age ${age}, grade ${grade}</p>
    ${
      courses.length
        ? `<ul>${courses.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`
        : "<p>No courses yet</p>"
    }
  </div>`;

const renderStudentList = (students) =>
  `<section>${students.map(renderStudentCard).join("\n")}</section>`;

console.log(
  renderStudentCard({ name: "Tom & <Jerry>", age: 16, grade: 10, courses: ["Maths"] })
);

// TODO: Convert regular functions to arrow functions

function add(a, b) { return a + b; }       const add = (a, b) => a + b;
function square(n) { return n * n; }       const square = (n) => n * n;       // or n => n * n
function greet() { return "Hello"; }       const greet = () => "Hello";
function makeUser(name) { return { name }; } const makeUser = (name) => ({ name }); // parentheses needed


const describe = (student) => {
  const label = student.grade >= 10 ? "senior" : "junior";
  return `${student.name} is a ${label}`;
};

function add(a, b) { return a + b; }       const add = (a, b) => a + b;
function square(n) { return n * n; }       const square = (n) => n * n;       // or n => n * n
function greet() { return "Hello"; }       const greet = () => "Hello";
function makeUser(name) { return { name }; } const makeUser = (name) => ({ name }); 


const describe = (student) => {
  const label = student.grade >= 10 ? "senior" : "junior";
  return `${student.name} is a ${label}`;
};


const counter = {
  count: 0,
  incrementLater() {
    setTimeout(() => {
      this.count++;          
      console.log(this.count); 
    }, 100);
  },
};
counter.incrementLater();
// TODO: Use arrow functions with array methods
const students = [
  { name: "Alice", age: 16, grade: 10 },
  { name: "Bob", age: 15, grade: 9 },
  { name: "Thandi", age: 17, grade: 11 },
  { name: "Liam", age: 14, grade: 8 },
];

const names = students.map((s) => s.name);                 
const seniors = students.filter((s) => s.grade >= 10);     
const avgAge = students.reduce((sum, s) => sum + s.age, 0) / students.length; 
const bob = students.find((s) => s.name === "Bob");        
const anyOver16 = students.some((s) => s.age > 16);        
const allTeens = students.every((s) => s.age >= 14);       


const byAge = [...students].sort((a, b) => a.age - b.age).map((s) => s.name);



const seniorNames = students
  .filter((s) => s.grade >= 10)
  .map((s) => s.name.toUpperCase());                      