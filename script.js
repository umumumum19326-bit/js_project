let task_main = document.getElementById("tASK_MAIN");
let input1 = document.getElementById("input1");
let addListbtn = document.getElementById("addListBtn");
let Total_tasks = document.getElementById("Total_tasks")
let Completed_Tasks = document.getElementById("Completed_tasks")
let Pending_Tasks = document.getElementById("pending_tasks")

let tasks = JSON.parse(localStorage.getItem("TAsKS")) || []

function createlist() {
    let task = {
        id: tasks.length + 1,
        title: input1.value,
        completed: false
    }
    tasks.push(task)

    let jsonTasks = JSON.stringify(tasks)
    localStorage.setItem("TAsKS", jsonTasks)
    renderList(task)

    input1.value = ""

}
function renderList(task) {
    let creat_li = document.createElement("li")
    creat_li.classList.add("creat_li")
    creat_li.innerText = task.title
    task_main.append(creat_li)
}
function refreshRender(params) {
    let taskData = JSON.parse(localStorage.getItem("TAsKS"))||[]
    taskData.forEach(task => {
        renderList(task)
    });

}
refreshRender()
// function Test() {
//     let TAskData=JSON.parse(localStorage.getItem("TAsKS"))
//     console.log(TAskData)

// }
addListbtn.addEventListener("click", createlist)

input1.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        createlist()
    }
})