import { getDataFromLS, LS_KEYS } from './local-storage-api';
import { tasksTemplate, taskTemplate } from './markup-tasks';
import refs from './refs';

const { taskListEl } = refs;

export function renderTasks() {
  const tasksData = getDataFromLS(LS_KEYS.tasks);
  const tasksMarkup = tasksTemplate(tasksData);

  taskListEl.insertAdjacentHTML('beforeend', tasksMarkup);
}

export function renderTask(task) {
  taskListEl.insertAdjacentHTML('beforeend', taskTemplate(task));
}
