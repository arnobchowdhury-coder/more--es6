const student = {
  name: 'Sakib',
  1: 50,
 'home-address' : 'Hatiya',
  marks : 90
}

// dot notation
const studentName = student.name;
//bracket notation
const studentOne = student['name'];

console.log(student['home-address']);

for (const key in student) {
  const value = student[key];
}

const propName = 'marks'
console.log(student[propName])