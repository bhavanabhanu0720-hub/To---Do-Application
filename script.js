function addTask(){
const taskInput=document.getElementById('taskInput');
const taskDate=document.getElementById('taskDate');
const taskTime=document.getElementById('taskTime');
const taskList=document.getElementById('taskList');

if(taskInput.value.trim()==='') return;

const li=document.createElement('li');

const taskSpan=document.createElement('span');
taskSpan.textContent=`${taskInput.value} (${taskDate.value} ${taskTime.value})`;

const actions=document.createElement('div');

const completeBtn=document.createElement('button');
completeBtn.textContent='✔';
completeBtn.onclick=()=>li.classList.toggle('completed');

const editBtn=document.createElement('button');
editBtn.textContent='✏';
editBtn.onclick=()=>{
const updated=prompt('Edit Task',taskInput.value);
if(updated) taskSpan.textContent=updated;
};

const deleteBtn=document.createElement('button');
deleteBtn.textContent='🗑';
deleteBtn.onclick=()=>li.remove();

actions.appendChild(completeBtn);
actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

li.appendChild(taskSpan);
li.appendChild(actions);

taskList.appendChild(li);

taskInput.value='';
taskDate.value='';
taskTime.value='';
}
