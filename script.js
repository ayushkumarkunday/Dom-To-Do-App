var inputTask = document.getElementById('input-task')
var btnAdd = document.getElementById('btn-add')
var taskList = document.getElementById('task-list')


btnAdd.addEventListener('click', function () {

    var taskText = inputTask.value;

    if(taskText === ""){
        alert("please write here some")
        return;
    }


    var li = document.createElement('li')
    li.innerText = taskText + " ";


    var btnDone = document.createElement('button')
    btnDone.innerText = "Done";
    btnDone.style.marginLeft = "10px";


    var btnDelete = document.createElement('button')
    btnDelete.innerText = "X";
    btnDelete.style.marginLeft = "5px";


    li.appendChild(btnDone);
    li.appendChild(btnDelete);

    taskList.appendChild(li);


    inputTask.value = "";


    btnDone.addEventListener('click', function(){
        li.style.textDecoration = "line-through";
    });


    btnDelete.addEventListener('click', function(){
        li.remove();
    });

});


var Gp = document.getElementById('Gp')
var P = document.getElementById('P')
var C = document.getElementById('C')


Gp.addEventListener('click',function(){
    console.log('Capture: Grandparent');
},true);


P.addEventListener('click',function(){
    console.log('Capture: Parent');
},true);


C.addEventListener('click', function(){
    console.log('Capture: Child');
},true);


Gp.addEventListener('click', function(){
    console.log('Bubble: Grandparent');
},false);


P.addEventListener('click', function(){
    console.log('Bubble: Parent');
},false);


C.addEventListener('click', function(){
    console.log('Bubble: Child');
},false);