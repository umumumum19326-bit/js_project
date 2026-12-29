let task_main = document.getElementById("tASK_MAIN");
let input1 = document.getElementById("input1");
let addListbtn = document.getElementById("addListBtn");
let Total_tasks = document.getElementById("Total_tasks")
let Completed_Tasks = document.getElementById("Completed_tasks")
let Pending_Tasks = document.getElementById("pending_tasks")
let Completed_tasks = document.getElementById("Completed_tasks")
let pending_task = document.getElementById("pending_tasks")
let progress_bar = document.getElementById("progress_bar")

let tasks = JSON.parse(localStorage.getItem("TAsKS")) || []
refreshRender();
updateNumber()

function refreshRender() {
    task_main.innerHTML = ""

    tasks.forEach(task => {
        renderList(task)
    });
}

function renderList(task) {
    let creat_li = document.createElement("li")
    creat_li.classList.add("creat_li")
    // =====================CReate Span
    let span1 = document.createElement("span")
    if (task.completed == true) {
        span1.classList.add("lineThroug")
    } else {
        span1.classList.remove("lineThroug")
    }

    span1.innerText = task.title
    // =================create checkBox
    let checkbox = document.createElement("input")
    checkbox.type = 'checkbox'
    checkbox.checked = task.completed
    checkbox.addEventListener("click", function () {
        task.completed = checkbox.checked
        if (task.completed) {
            span1.classList.add("lineThroug")
        }
        else {
            span1.classList.remove("lineThroug")
        }
        saveToLocal()

        refreshRender()
        updateNumber()

    })


    // ======================create div
    let fDiv = document.createElement("div")
    fDiv.classList.add("style1")
    fDiv.append(checkbox, span1)
    creat_li.append(fDiv)


    // ============deLeteBtn
    let deleteBtn = document.createElement("button")
    deleteBtn.innerHTML = `<i class="ri-delete-bin-5-fill fs-2 text-danger text-bg-light border-0"></i>`
    deleteBtn.addEventListener("click", function () {
        tasks = tasks.filter((ts) => {
            return ts.id !== task.id
        })
        saveToLocal()
        refreshRender()
        updateNumber()

    })

    creat_li.append(deleteBtn)
    task_main.append(creat_li)
}
function createlist() {
    let task = {
        id: tasks.length + 1,
        title: input1.value,
        completed: false
    }
    tasks.push(task)

    saveToLocal()
    renderList(task)
    updateNumber()
    input1.value = ""
}
function saveToLocal() {
    let jsonTasks = JSON.stringify(tasks)
    localStorage.setItem("TAsKS", jsonTasks)

}
function updateNumber() {
    let total_lenght = tasks.length
    Total_tasks.textContent = total_lenght
    let completed_lenght = document.querySelectorAll(".lineThroug").length
    Completed_tasks.textContent = completed_lenght

    pending_task.textContent = +total_lenght - +completed_lenght
    let progress_width = +completed_lenght / +total_lenght * 100
    if (total_lenght == 0) {
        document.querySelector("#progress_bar").style.width = `0%`
        document.querySelector("#progress_bar").textContent = `0%`

    }
    document.querySelector("#progress_bar").style.width = `${Math.round(progress_width)}%`
    document.querySelector("#progress_bar").textContent = `${Math.round(progress_width)}%`

}
addListbtn.addEventListener("click", createlist)

input1.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        createlist()
    }
})