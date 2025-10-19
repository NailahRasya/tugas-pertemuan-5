var todoForm = document.getElementById('todoForm');
var todoInput = document.getElementById('todoInput');
var todoList = document.getElementById('todoList');

var todos = [];

function loadTodos() {
    var storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
        todos = JSON.parse(storedTodos);
    }
    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = '';
    
    for (var i = 0; i < todos.length; i++) {
        var todo = todos[i];
        
        var li = document.createElement('li');
        
        if (todo.completed) {
            li.className = 'completed';
        }
        
        var taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = todo.text;
        
        taskText.addEventListener('click', function(index) {
            return function() {
                todos[index].completed = !todos[index].completed;
                saveTodos();
                renderTodos();
            };
        }(i));
        
        var editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', function(index) {
            return function() {
                var newText = prompt('Edit tugas:', todos[index].text);
                if (newText && newText.trim() !== '') {
                    todos[index].text = newText.trim();
                    saveTodos();
                    renderTodos();
                }
            };
        }(i));
        
        var deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Hapus';
        deleteBtn.addEventListener('click', function(index) {
            return function() {
                todos.splice(index, 1);
                saveTodos();
                renderTodos();
            };
        }(i));
        
        li.appendChild(taskText);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        
        todoList.appendChild(li);
    }
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var text = todoInput.value.trim();
    if (text !== '') {
        todos.push({ text: text, completed: false });
        saveTodos();
        renderTodos();
        todoInput.value = ''; 
    }
});

loadTodos();