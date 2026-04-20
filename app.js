let storedTasks = localStorage.getItem("tasks");
let input=document.querySelector("#taskInput");
let addBtn=document.querySelector("#addBtn");
let taskList=document.querySelector("#taskList");
let tasks=[];
 
if (storedTasks) {
    tasks = JSON.parse(storedTasks);
}
for(let i=0;i<tasks.length;i++){
    let li=document.createElement("li");
    let deleteBtn=document.createElement("button");
    deleteBtn.innerText="delete";
  deleteBtn.addEventListener("click",()=>{
    li.remove();
    let taskText = tasks[i];
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
})
    
    li.innerText=tasks[i];
    li.append(deleteBtn);
    taskList.append(li);
}
  

addBtn.addEventListener("click",()=>{
   let newItem=document.createElement("li");
   let deleteBtn=document.createElement("button");
   deleteBtn.innerText="delete"
    let taskText = input.value.trim();
    newItem.innerText=taskText;
   
  
    if(taskText==="")
    {
        input.value="Type something beach.."
        return;
    }
   
    newItem.append(deleteBtn);
   deleteBtn.addEventListener("click",()=>{
    newItem.remove();
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
})
    tasks.push(taskText);
    taskList.append(newItem);
    localStorage.setItem("tasks", JSON.stringify(tasks));
      
    input.value="";
}
)


