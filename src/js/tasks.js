import refs from './refs';
import {
  getDataFromLS,
  setDataToLs,
  removeDataFromLS,
  LS_KEYS,
} from './local-storage-api';

import { renderTasks, renderTask } from './render-tasks';
import { nanoid } from 'nanoid';

const { formEl, submitBtnEl, taskListEl } = refs;

const initialFormData = { taskName: '', taskDescription: '' };
let formData = { ...initialFormData };
let tasks = [];

formEl.addEventListener('input', handleFormElInput);
formEl.addEventListener('submit', handleFormElSubmit);

taskListEl.addEventListener('click', e => {
  const isDeleteTaskBtn = e.target.dataset.typeBtn === 'delete';
  if (!isDeleteTaskBtn) return;

  const taskElem = e.target.closest('.task-list-item');
  deleteTask(taskElem);
});

//!======================================================

initFormState();
initTasks();

function initFormState() {
  const data = getDataFromLS(LS_KEYS.form);

  try {
    if (data && typeof data === 'object') {
      const formKeys = Object.keys(data);

      for (const key of formKeys) {
        if (!(key in formData)) continue;
        formData[key] = data[key] || '';
      }

      const { taskName: taskNameEl, taskDescription: taskDescriptionEl } =
        getFormElements();

      if (taskNameEl && taskDescriptionEl) {
        taskNameEl.value = formData.taskName;
        taskDescriptionEl.value = formData.taskDescription;
      }
    }
  } catch (error) {
    console.warn('Failed to parse LS or restore form state', error);
  }
}

function initTasks() {
  const data = getDataFromLS(LS_KEYS.tasks, []);

  try {
    if (data.length > 0) {
      tasks = data;
      renderTasks();
    }
  } catch (error) {
    console.warn('Failed to parse LS or restore form state', error);
  }
}

function getFormElements() {
  const formKeys = Object.keys(formData);
  const formElements = {};

  for (const key of formKeys) {
    formElements[key] = formEl.elements[key];
  }

  return formElements;
}

//!======================================================

function handleFormElInput(e) {
  const { name, value } = e.target;

  if (!(name in formData)) return;
  formData[name] = value;

  updateSubmitState();
  setDataToLs(LS_KEYS.form, formData);
}

function handleFormElSubmit(e) {
  e.preventDefault();

  const isValidFormData = isFormValid();

  if (!isValidFormData) {
    submitBtnEl.disabled = true;
    return;
  }

  const { taskName, taskDescription } = trimFormData(formData);
  const newTask = createTask(taskName, taskDescription);

  tasks.push(newTask);
  renderTask(newTask);
  setDataToLs(LS_KEYS.tasks, tasks);

  resetForm(formEl);
}

function isFormValid() {
  const trimmedData = trimFormData(formData) || {};
  const { taskName, taskDescription } = trimmedData;

  if (taskName == null || taskDescription == null) return false;

  const isEmptyName = taskName.length === 0;
  const isEmptyDescription = taskDescription.length === 0;

  return !isEmptyName && !isEmptyDescription;
}

function trimFormData(formDataObj) {
  const formKeys = Object.keys(formDataObj);

  const trimmedData = { ...formDataObj };

  for (const key of formKeys) {
    trimmedData[key] = formDataObj[key]?.trim() || '';
  }

  return trimmedData;
}

function resetForm(formEl) {
  formEl.reset();
  formData = { ...initialFormData };
  updateSubmitState();

  removeDataFromLS(LS_KEYS.form);
}

function updateSubmitState() {
  submitBtnEl.disabled = !isFormValid();
}

//!======================================================
function createTask(name, desc) {
  return {
    taskId: nanoid(),
    taskName: name,
    taskDescription: desc,
  };
}

function deleteTask(element) {
  if (!element) return;

  const elementID = element.dataset.id;

  tasks = tasks.filter(task => task.taskId !== elementID);
  element.remove();
  setDataToLs(LS_KEYS.tasks, tasks);
}
