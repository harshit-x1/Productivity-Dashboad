function elems() {
    let elems = document.querySelectorAll('.elem')
    let fullElems = document.querySelectorAll('.fullElem')
    let btn = document.querySelectorAll('.fullElem button')
    let header = document.querySelector('header')
    elems.forEach(val => {
        val.addEventListener("click", e => {
            fullElems[val.id].style.display = "block";
            header.style.display = "none"
        })
    })
    btn.forEach(vals => {
        vals.addEventListener("click", elem => {
            vals.closest(".fullElem").style.display = "none";
            header.style.display = "flex"
        })
    })
}
elems();

function header(){

    let ApiKey = '7fe9f914d94146a188774854262311';
    let temp = document.querySelector('header .temp .temp-1 h2');
let hum = document.querySelector('header .temp .temp-2 .hum')
let prep = document.querySelector('header .temp .temp-2 .prep')
let wind = document.querySelector('header .temp .temp-2 .wind')
let City = 'Patna'
async function WeatherApi() {
    let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${ApiKey}&q=${City}`)
    let data = await response.json();
    console.log(data.current);
    temp.innerHTML = `${data.current.temp_c}°C`
    hum.innerHTML = `Humidity - ${data.current.humidity}%`
    prep.innerHTML = `Precipitation - ${data.current.precip_in}%`
    wind.innerHTML = `Wind - ${data.current.wind_kph} km/h`
}
WeatherApi()
setInterval(() => {
    WeatherApi()
}, 15 * 60 * 1000);

let dayss = document.querySelector('header .time .time-2 h4')
let month = document.querySelector('header .time .time-1 h3')
let times = document.querySelector('header .time .time-2 h3')
let date = null;
function timedate() {
    let days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let months = [
        'January', 'February', 'March', 'April',
        'May', 'June', 'July', 'August',
        'September', 'October', 'November', 'December'
    ];
    date = new Date;
    let hours = String(date.getHours() % 12 || 12).padStart(2, '0');
    let min = String(date.getMinutes()).padStart(2, '0');
    let seconds = String(date.getSeconds()).padStart(2, '0');
    let ampm = date.getHours() >= 12 ? 'PM' : 'AM';
    dayss.innerHTML = `${days[date.getDay()]},`
    month.innerHTML = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
    times.innerHTML = `${hours}:${min}:${seconds} ${ampm}`;
}
timedate();
setInterval(()=>{
    timedate()
}, 1000)

}
header();

function todopage() {
    let form = document.querySelector('.todo-fullpage .todo-container .addtask form')
    let inp = document.querySelector(' .addtask form #inp')
    let tArea = document.querySelector('.addtask form textarea')
    let allTask = document.querySelector('.todo-container .alltask')
    let currenttask = []

    if (localStorage.getItem("currenttask")) {
        currenttask = JSON.parse(localStorage.getItem("currenttask"))
    } else {
        console.log(" ");

    }

    function rendertask() {
        let sum = " ";
        currenttask.forEach((elem, idx) => {
            sum += `<div class="Task">
        <div class="yoyo">
        <h3> ${elem.task} </h3>
        <h4 id= ${idx} class='btns'>Mark as complete</h4>
        </div>
        <div class="detail">
        [${elem.details}]
        </div>
        </div>`
        });
        allTask.innerHTML = sum
    }
    rendertask();


    form.addEventListener('submit', val => {
        val.preventDefault();
        currenttask.push(
            {
                task: inp.value,
                details: tArea.value,
            }
        )
        rendertask();
        localStorage.setItem('currenttask', JSON.stringify(currenttask))
        inp.value = ""
        tArea.value = " "
    })


    allTask.addEventListener("click", e => {
        if (e.target.tagName === 'H4') {
            let ids = e.target.id;
            currenttask.splice(ids, 1)
            localStorage.setItem("currenttask", JSON.stringify(currenttask));

            rendertask();
        }
    })
}
todopage();

function dailyplanner() {
    let mainplan = document.querySelector('.dailyplanner-fullpage .main-planner')
    let arr = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00-${7 + idx}:00`)
    let dayplandata = JSON.parse(localStorage.getItem('mainplan')) || {}
    let sum = ''
    arr.forEach((val, idx) => {
        let savedata = dayplandata[idx] || ''
        sum = sum + `<div class="plans">
        <h5>${val}</h5>
        <input id=${idx} type="text" value="${savedata}">
        </div>`

    })

    mainplan.innerHTML = sum;

    let inp2 = document.querySelectorAll('.dailyplanner-fullpage .main-planner .plans input')
    inp2.forEach(val => {
        val.addEventListener("input", () => {
            console.log(val.id);
            dayplandata[val.id] = val.value;

            localStorage.setItem("mainplan", JSON.stringify(dayplandata))

        })
    })
}
dailyplanner();

function Quotes() {
    let h3 = document.querySelector('.motivation1 .h3')
    let h4 = document.querySelector('.motivation1 .h4')
    fetch('https://dummyjson.com/quotes/random')
        .then(row => row.json())
        .then(val => {
            h3.innerHTML = val.quote;
            h4.innerHTML = val.author;
        })
}
Quotes();

function pomodoro() {
    let time = document.querySelector('.pomodoro-fullpage .pomo1 h3')
    let start = document.querySelector(".pomo1 .pomo2 #pomo-start")
    let Pause = document.querySelector(".pomo1 .pomo2 #pomo-pause")
    let Reset = document.querySelector(".pomo1 .pomo2 #pomo-reset")
    let session = document.querySelector('.pomodoro-fullpage .pomo1 h2')
    let Totalsec = 25 * 60;
    let isWorking = true;
    let timeInterval = null;
    function updatetimer() {
        let min = Math.floor(Totalsec / 60);
        let sec = Math.floor(Totalsec % 60);
        time.innerHTML = `${String(min).padStart(2, 0)}:${String(sec).padStart(2, 0)}`
    }
    updatetimer();

    function StartTimer() {
        if (isWorking) {
            clearInterval(timeInterval);
            timeInterval = setInterval(function () {
                if (Totalsec > 0) {
                    Totalsec--;
                    updatetimer();
                } else {
                    isWorking = false
                    clearInterval(timeInterval);
                    time.innerHTML = '05:00';
                    Totalsec = 5 * 60;
                    session.textContent = 'Take a Break'
                    session.style.backgroundColor = 'red'
                }
            }, 1000)
        } else {
            timeInterval = setInterval(function () {
                if (Totalsec > 0) {
                    Totalsec--;
                    updatetimer();
                } else {
                    isWorking = true;
                    clearInterval(timeInterval);
                    time.innerHTML = '25:00';
                    Totalsec = 25 * 60;
                    session.textContent = 'Work Session'
                    session.style.backgroundColor = 'seagreen'
                }
            }, 1000)
        }
    }
    function PauseTimer() {
        clearInterval(timeInterval);
        timeInterval = null;
    }
    function ResetTimer() {
        Totalsec = 25 * 60;
        updatetimer();
    }

    start.addEventListener('click', StartTimer);
    Pause.addEventListener('click', PauseTimer);
    Reset.addEventListener('click', ResetTimer);
}
pomodoro();

function Goal() {
    let form2 = document.querySelector('.Goal-fullpage .goal1 .goal-one form')
    let Goal1 = document.querySelector('.Goal-fullpage .goal1 .goal-two')
    let tArea2 = document.querySelector('.goal1 .goal-one textarea');
    let GoalsArr = []


    if (localStorage.getItem('GoalsArr')) {
        GoalsArr = JSON.parse(localStorage.getItem("GoalsArr"))
    } else {
        console.log('');

    }


    function RenderGoal() {
        let sum = ''
        GoalsArr.forEach((val, idx) => {
            sum = sum + `<div class="Goals">
        <div class="Goals-1">
        <h4>${val.Goal}</h4>
        <p>${val.Details}</p></div>
        <div class="Goals-2" id='${idx}'> <h5>Remove</h5></div>
        </div>`
        })
        Goal1.innerHTML = sum

    }
    RenderGoal();


    let inp2 = document.querySelector('.goal1 .goal-one .texts')
    form2.addEventListener('submit', val => {
        val.preventDefault();
        GoalsArr.push(
            {
                Goal: inp2.value,
                Details: tArea2.value,
            }
        );
        RenderGoal();
        localStorage.setItem('GoalsArr', JSON.stringify(GoalsArr))
        inp2.value = '';
        tArea2.value = '';
    })
    let Btn3 = document.querySelectorAll('.Goal-fullpage .goal1 .goal-two .Goals .Goals-2 h5')
    let Goal = document.querySelector('.Goal-fullpage .goal1 .goal-two')
    Goal.addEventListener("click", e => {
        if (e.target.tagName === 'H5') {
            let ids = e.target.parentElement.id
            GoalsArr.splice(ids, 1)
            localStorage.setItem('GoalsArr', JSON.stringify(GoalsArr))
            RenderGoal();
        }

    })


}
Goal();