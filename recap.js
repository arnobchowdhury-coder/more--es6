// var let const
const tax = 5000;
let eta = 5;
eta = 2;

const student = { name: 'nayeem', marks: 50 }
const friends =['sakib','shuvo','shorov']

// default parameter
function add(num1, num2 = 0) {
  
}

// template string

const dynamicText = `My Tax : ${tax} and marks ${student.marks * 1.2} has friend : ${friends[1]}`;
const innerHTML = `
<div>
        <h1>Hello: ${friends.length}</h1>
        <p>This is my friend</p>
</div>
`

// arrow function

const add2 = (num1, num2 = 0) => num1 + num2;
const tenTimes = x => x * 10;

// spread operator 
const newFriends = [...friends, 'shuvra'];

// destructuring
const { marks: totalMarks,age=0 } = student;
//console.log(totalMarks,age )
const [firstFriend] = friends;
