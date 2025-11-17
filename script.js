const controls = document.querySelector("#controls");
const prevBtn = document.querySelector("#prev-btn");
const formattedDateEl = document.getElementById("formattedDate");
const nextBtn = document.querySelector("#next-btn");
const daysContainer = document.getElementById("days");
const dateTaskContainer = document.getElementById("date-tasks");

let currentDate = new Date();

let state = {
  selectedDate: currentDate.getDate(),
  tasks: {},
};

function displayCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const formattedDate = currentDate.toLocaleString("en-GB", {
    month: "long",
    year: "numeric",
  });

  formattedDateEl.innerHTML = `${formattedDate}`;

  const firstDay = new Date(year, month, 1);
  const firstDayIndex = firstDay.getDay();

  const lastDay = new Date(year, month + 1, 0);
  const numberOfDays = lastDay.getDate();
  console.log(firstDayIndex, numberOfDays);

  for (let i = 1; i <= firstDayIndex; i++) {
    let div = document.createElement("div");
    div.innerHTML = "";

    daysContainer.appendChild(div);
  }

  for (let i = 1; i <= numberOfDays; i++) {
    let div = document.createElement("div");
    div.className =
      "w-3/4 date p-2 flex justify-center items-center hover:bg-gray-500/60 hover:text-slate-200 hover:shadow-lg hover:shadow-zinc-600/50 hover:rounded-full hover:scale-110 transition-all duration-200 cursor-pointer";
    div.innerHTML = `<p class="text-sm md:text-xl font-bold">${i}</p>`;

    daysContainer.appendChild(div);
  }
}

function init() {
  displayCalendar();
}

init();
