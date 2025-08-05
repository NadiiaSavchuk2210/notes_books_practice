export const taskTemplate = item => {
  const { taskId, taskName, taskDescription } = item;
  return `<li class="task-list-item" data-id="${taskId}">
            <button class="task-list-item-btn" data-type-btn="delete">Delete</button>
            <h3>${taskName}</h3>
            <p>${taskDescription}</p>
          </li>`;
};

export const tasksTemplate = items => items.map(taskTemplate).join('\n');
