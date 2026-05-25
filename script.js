

document.addEventListener('DOMContentLoaded', () => {


    const todoInput = document.getElementById('todoInput')
    const addBtn = document.getElementById('add-task-Btn')
    const taskContainer = document.getElementById('task-container')

    let tasks = JSON.parse(localStorage.getItem('tasks')) || []
    tasks.forEach(task => renderTask(task))

    addBtn.addEventListener('click',() => {

        const taskText = todoInput.value.trim()

        if(todoInput.value === "") return


        const newTask = {
            id:Date.now(),
            text:taskText,
            completed: false,

        }
        tasks.push(newTask)
        savedTasks()
        renderTask(newTask)

        todoInput.value = ""
    })

    function renderTask (task) {

        const div = document.createElement('div')
        div.setAttribute("data-id", task.id)
        div.className = "flex items-center justify-between bg-gray-100 mt-4 p-4 rounded-xl shadow-sm  hover:shadow-md transition space-y-3  "

        div.innerHTML = `
          <p class="text-black  ">${task.text} </p>
          <button 
                class=" bg-orange-500 hover:bg-orange-600 transition   font-medium   rounded-lg py-2  text-white  px-4 deleteBtn "   >Delete</button>
        `
        const deleteBtn = div.querySelector('.deleteBtn')
        deleteBtn.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id)
            savedTasks()
            div.remove()
        })
        taskContainer.appendChild(div)

    }

    function savedTasks () {
        localStorage.setItem('tasks',JSON.stringify(tasks))
    }

})
