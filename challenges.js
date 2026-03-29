let btn = document.getElementById("btn");

 
let colors = ["red", "blue", "green", "yellow", "purple", "orange","pink", "black", ];

btn.addEventListener("click", function() {

   
  let randomIndex = Math.floor(Math.random() * colors.length);
  let color = colors[randomIndex];

  document.body.style.backgroundColor = color;

});






let count = 0;

let display = document.getElementById("count");
let incBtn = document.getElementById("inc");
let decBtn = document.getElementById("dec");
let resetBtn = document.getElementById("reset");


incBtn.addEventListener("click", () => {
  count++;
  display.textContent = count;
});


decBtn.addEventListener("click", () => {
  count--;
  display.textContent = count;
});


resetBtn.addEventListener("click", () => {
  count = 0;
  display.textContent = count;
});



let input = document.getElementById("input");
let output = document.getElementById("output");

input.addEventListener("input", () => {
  output.textContent = input.value;
});


let btnToggle = document.getElementById("toggle");
let card = document.getElementById("card");

btnToggle.addEventListener("click", () => {
  card.classList.toggle("dark");
});



let quotes = [
  "Stay hungry, stay foolish.",
  "Code is like humor.",
  "First solve the problem.",
  "Make it work, make it right.",
  "Never stop learning."
];

let quoteText = document.getElementById("quote");

document.getElementById("quoteBtn").addEventListener("click", () => {
  let i = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[i];
});


let steps = document.querySelectorAll(".step");
let current = 0;

function showStep(i) {
  steps.forEach(step => step.classList.remove("active"));
  steps[i].classList.add("active");
}

document.getElementById("next").addEventListener("click", () => {
  if (current < steps.length - 1) {
    current++;
    showStep(current);
  }
});

document.getElementById("prev").addEventListener("click", () => {
  if (current > 0) {
    current--;
    showStep(current);
  }
});



let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numbers = "0123456789";
let symbols = "!@#$%^&*";

document.getElementById("generate").addEventListener("click", () => {
  let len = document.getElementById("length").value;
  let chars = "abcdefghijklmnopqrstuvwxyz";

  if (document.getElementById("upper").checked) chars += upper;
  if (document.getElementById("number").checked) chars += numbers;
  if (document.getElementById("symbol").checked) chars += symbols;

  let password = "";
  for (let i = 0; i < len; i++) {
    let rand = Math.floor(Math.random() * chars.length);
    password += chars[rand];
  }

  document.getElementById("result").textContent = password;
});

 
let textarea = document.getElementById("text");
let counts = document.getElementById("counts");

textarea.addEventListener("input", () => {
  let length = textarea.value.length;

  counts.textContent = length + " / 280";

  if (length > 280) {
    counts.style.color = "red";
  } else {
    counts.style.color = "black";
  }
});




let stars = document.querySelectorAll("#stars span");
let ratingText = document.getElementById("rating");

stars.forEach((star, index) => {

   
  star.addEventListener("mouseover", () => {
    stars.forEach(s => s.classList.remove("activee"));
    for (let i = 0; i <= index; i++) {
      stars[i].classList.add("activee");
    }
  });

  
  star.addEventListener("click", () => {
    ratingText.textContent = index + 1;
  });

});



const inputt = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.onclick = () => {
  const text = inputt.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;

  li.onclick = () => li.remove();

  list.appendChild(li);
  inputt.value = "";
};



const search = document.getElementById("search");
const items = document.querySelectorAll(".name");

search.oninput = () => {
  const value = search.value.toLowerCase();

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(value) ? "block" : "none";
  });
};



let time = 0;
let interval = null;

const displayy = document.getElementById("time");

function format(ms) {
  let min = Math.floor(ms / 60000);
  let sec = Math.floor((ms % 60000) / 1000);
  let milli = ms % 1000;

  return `${min}:${sec}:${milli}`;
}

function start() {
  if (interval) return;

  interval = setInterval(() => {
    time += 10;
    displayy.textContent = format(time);
  }, 10);
}

function stop() {
  clearInterval(interval);
  interval = null;
}

function reset() {
  stop();
  time = 0;
  displayy.textContent = "0:0:0";
}




const openBtn = document.getElementById("open");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");

openBtn.onclick = () => modal.style.display = "block";

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};




const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content");

tabs.forEach((tab, index) => {
  tab.onclick = () => {
    contents.forEach(c => c.style.display = "none");
    contents[index].style.display = "block";
  };
});





const displayCalc = document.getElementById("calc");

function append(val) {
  displayCalc.value += val;
}

function clearCalc() {
  displayCalc.value = "";
}

function calculate() {
  try {
    displayCalc.value = eval(displayCalc.value);
  } catch {
    displayCalc.value = "Error";
  }
}


const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passError = document.getElementById("passError");

email.oninput = () => {
  if (!email.value.includes("@")) {
    emailError.textContent = "Email invalid";
  } else {
    emailError.textContent = "";
  }
};

password.oninput = () => {
  if (password.value.length < 8) {
    passError.textContent = "Min 8 characters";
  } else {
    passError.textContent = "";
  }
};