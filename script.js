let tasks = [];

function addTask(){

    let taskName = document.getElementById("taskName").value;
    let priority = document.getElementById("priority").value;

    if(taskName === ""){
        alert("Enter task name");
        return;
    }

    let task = {
        name: taskName,
        priority: priority,
        completed:false
    };

    tasks.push(task);

    document.getElementById("taskName").value="";

    displayTasks(tasks);
}