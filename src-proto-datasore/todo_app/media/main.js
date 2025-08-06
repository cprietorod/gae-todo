function init(){
    var apiRoot = '//' + window.location.host + '/_ah/api';
    gapi.client.load('todo', 'v1', function() {
        loadTodos();
    },apiRoot);
}

function addTodo(button){
    button.disabled = true;
    var title = document.getElementById("newTitle").value;
    gapi.client.todo.todo.insert({'title':title}).execute(function(resp) {
        setTimeout(function(){
            document.getElementById("newTitle").value = '';
            loadTodos();
            button.disabled = false;
        }, 500);
    });
}

function delTodo(id, button){
    button.disabled = true;
    var todoItem = button.parentElement.parentElement;
    todoItem.classList.add('fade-out');
    setTimeout(function(){
        gapi.client.todo.todo.delete({'id':id}).execute(function(resp) {
            loadTodos();
        });
    }, 500);
}

function toggleTodo(id){
    gapi.client.todo.todo.toggle({'id':id}).execute(function(resp) {
        console.log(resp);
    });
}

function loadTodos(){
    gapi.client.todo.todos.list().execute(function(resp) {
        console.log(resp.items);
        var todoList = document.getElementById('todo-list');
        todoList.innerHTML = '';
        items = resp.items;
        for(var i = 0; i < items.length; i++){
            var todoItem = document.createElement('div');
            todoItem.className = 'flex items-center justify-between py-2 border-b fade-in';
            var title = document.createElement('span');
            title.textContent = items[i].title;
            title.className = items[i].completed ? 'line-through' : '';
            var checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = items[i].completed;
            checkbox.onchange = (function(id){
                return function(){
                    toggleTodo(id);
                }
            })(items[i].id);
            var deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded';
            deleteButton.onclick = (function(id, button){
                return function(){
                    delTodo(id, button);
                }
            })(items[i].id, deleteButton);
            var controls = document.createElement('div');
            controls.appendChild(checkbox);
            controls.appendChild(deleteButton);
            todoItem.appendChild(title);
            todoItem.appendChild(controls);
            todoList.appendChild(todoItem);
        }
    });
}
