// TODO: Implement the addTask function
function addTask() {
    // 1. Get the input value from the text box
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    // 2. Validate the input (not empty)
    if (taskText === '') {
        alert('Будь ласка, введіть завдання.');
        return;
    }

    // 3. Create a new list item (li) with task text
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = taskText;

    // 4. Add complete and remove buttons to each task
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✓';
    completeBtn.title = 'Complete';
    completeBtn.addEventListener('click', function () {
        span.classList.toggle('completed');
    });

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.classList.add('remove-btn');
    removeBtn.addEventListener('click', function () {
        li.remove();
    });

    li.appendChild(completeBtn);
    li.appendChild(span);
    li.appendChild(removeBtn);

    // 5. Add the new item to the task list (ul)
    const taskList = document.getElementById('taskList');
    taskList.appendChild(li);

    // 6. Clear the input field
    input.value = '';
}