        document.addEventListener('DOMContentLoaded', () => {
            const textInputs = [
                'daily-notes',
                'txt-weekly'
            ];

            const saveStatus = document.getElementById('save-status');
            const lastSaved = document.getElementById('last-saved');
            const todayDate = document.getElementById('today-date');
            const calendarGrid = document.getElementById('calendar-grid');
            const monthPrev = document.getElementById('month-prev');
            const monthNext = document.getElementById('month-next');
            const monthTitle = document.getElementById('month-title');
            const monthToday = document.getElementById('month-today');
            const weeklyRange = document.getElementById('weekly-range');
            const weeklyPrev = document.getElementById('weekly-prev');
            const weeklyNext = document.getElementById('weekly-next');
            const taskModalEl = document.getElementById('taskModal');
            const taskModalDesc = document.getElementById('taskModalDesc');
            const taskModalImages = document.getElementById('taskModalImages');
            const taskModalPreview = document.getElementById('taskModalPreview');
            const taskModalDate = document.getElementById('taskModalDate');
            const taskModalTitle = document.getElementById('taskModalTitle');
            const taskModalStart = document.getElementById('taskModalStart');
            const taskModalEnd = document.getElementById('taskModalEnd');
            const taskModalEdit = document.getElementById('taskModalEdit');
            const taskModalSave = document.getElementById('taskModalSave');
            const taskModal = new bootstrap.Modal(taskModalEl);
            const dailyClock = document.getElementById('daily-clock');
            const dayPrev = document.getElementById('day-prev');
            const dayNext = document.getElementById('day-next');
            const dayToday = document.getElementById('day-today');
            const weatherCityInput = document.getElementById('weather-city-input');
            const weatherSearch = document.getElementById('weather-search');
            const weatherResults = document.getElementById('weather-results');
            const weatherCitySelect = document.getElementById('weather-city-select');
            const weatherRemove = document.getElementById('weather-remove');
            const weatherStatus = document.getElementById('weather-status');
            const weatherCards = document.getElementById('weather-cards');
            const recurringManage = document.getElementById('recurring-manage');
            const recurringAll = document.getElementById('recurring-all');
            const recurringWeekdaysBtn = document.getElementById('recurring-weekdays-btn');
            const recurringManagerList = document.getElementById('recurring-manager-list');
            const recurringModalEl = document.getElementById('recurringModal');
            const recurringModal = new bootstrap.Modal(recurringModalEl);
            const createTaskModalEl = document.getElementById('createTaskModal');
            const createTaskModal = new bootstrap.Modal(createTaskModalEl);
            const createTaskModalTitle = document.getElementById('createTaskModalTitle');
            const createTaskText = document.getElementById('createTaskText');
            const createTaskDate = document.getElementById('createTaskDate');
            const createTaskStart = document.getElementById('createTaskStart');
            const createTaskEnd = document.getElementById('createTaskEnd');
            const createTaskCategory = document.getElementById('createTaskCategory');
            const createTaskSave = document.getElementById('createTaskSave');
            const yearPrev = document.getElementById('year-prev');
            const yearNext = document.getElementById('year-next');
            const yearTitle = document.getElementById('year-title');
            const yearCurrent = document.getElementById('year-current');
            const financePrev = document.getElementById('finance-prev');
            const financeNext = document.getElementById('finance-next');
            const financeToday = document.getElementById('finance-today');
            const financeMonthTitle = document.getElementById('finance-month-title');
            const financeMonthIncome = document.getElementById('finance-month-income');
            const financeMonthProjected = document.getElementById('finance-month-projected');
            const financeMonthRealized = document.getElementById('finance-month-realized');
            const financeMonthPending = document.getElementById('finance-month-pending');
            const financeEntryOpen = document.getElementById('finance-entry-open');
            const financeEntryModalEl = document.getElementById('financeEntryModal');
            const financeEntryType = document.getElementById('finance-entry-type');
            const financeIncomeDesc = document.getElementById('finance-income-desc');
            const financeIncomeAmount = document.getElementById('finance-income-amount');
            const financeIncomeDate = document.getElementById('finance-income-date');
            const financeIncomeAdd = document.getElementById('finance-income-add');
            const financeIncomeList = document.getElementById('finance-income-list');
            const financeExpenseDesc = document.getElementById('finance-expense-desc');
            const financeExpenseAmount = document.getElementById('finance-expense-amount');
            const financeExpenseDate = document.getElementById('finance-expense-date');
            const financeExpenseAdd = document.getElementById('finance-expense-add');
            const financeExpenseList = document.getElementById('finance-expense-list');
            const financeInstallDesc = document.getElementById('finance-install-desc');
            const financeInstallTotal = document.getElementById('finance-install-total');
            const financeInstallCount = document.getElementById('finance-install-count');
            const financeInstallDate = document.getElementById('finance-install-date');
            const financeInstallCard = document.getElementById('finance-install-card');
            const financeInstallAdd = document.getElementById('finance-install-add');
            const financeInstallmentList = document.getElementById('finance-installment-list');
            const financeRecurringName = document.getElementById('finance-recurring-name');
            const financeRecurringAmount = document.getElementById('finance-recurring-amount');
            const financeRecurringDay = document.getElementById('finance-recurring-day');
            const financeRecurringStart = document.getElementById('finance-recurring-start');
            const financeRecurringEnd = document.getElementById('finance-recurring-end');
            const financeRecurringTotal = document.getElementById('finance-recurring-total');
            const financeRecurringAdd = document.getElementById('finance-recurring-add');
            const financeRecurringList = document.getElementById('finance-recurring-list');
            const financeRecurringMonthList = document.getElementById('finance-recurring-month-list');
            const financeCardName = document.getElementById('finance-card-name');
            const financeCardClose = document.getElementById('finance-card-close');
            const financeCardDue = document.getElementById('finance-card-due');
            const financeCardAdd = document.getElementById('finance-card-add');
            const financeCardList = document.getElementById('finance-card-list');
            const financeSpentForecast = document.getElementById('finance-spent-forecast');
            const financeSavingsList = document.getElementById('finance-savings-list');
            const financeCardForecast = document.getElementById('finance-card-forecast');
            const financeReceiptsList = document.getElementById('finance-receipts-list');
            const financeFinancingList = document.getElementById('finance-financing-list');
            const financeInOutSummary = document.getElementById('finance-inout-summary');
            const financeNextMonthPreview = document.getElementById('finance-next-month-preview');
            const financePaymentModalEl = document.getElementById('financePaymentModal');
            const financePaymentInfo = document.getElementById('finance-payment-info');
            const financePaymentAmount = document.getElementById('finance-payment-amount');
            const financePaymentFile = document.getElementById('finance-payment-file');
            const financePaymentSave = document.getElementById('finance-payment-save');
            const financeRecurringEditModalEl = document.getElementById('financeRecurringEditModal');
            const financeRecurringEditName = document.getElementById('finance-recurring-edit-name');
            const financeRecurringEditAmount = document.getElementById('finance-recurring-edit-amount');
            const financeRecurringEditDay = document.getElementById('finance-recurring-edit-day');
            const financeRecurringEditStart = document.getElementById('finance-recurring-edit-start');
            const financeRecurringEditEnd = document.getElementById('finance-recurring-edit-end');
            const financeRecurringEditTotal = document.getElementById('finance-recurring-edit-total');
            const financeRecurringEditSave = document.getElementById('finance-recurring-edit-save');
            const financeReceiptModalEl = document.getElementById('financeReceiptModal');
            const financeReceiptBody = document.getElementById('finance-receipt-body');
            const financePaymentModal = new bootstrap.Modal(financePaymentModalEl);
            const financeRecurringEditModal = new bootstrap.Modal(financeRecurringEditModalEl);
            const financeReceiptModal = new bootstrap.Modal(financeReceiptModalEl);
            const financeReportPrev = document.getElementById('finance-report-prev');
            const financeReportNext = document.getElementById('finance-report-next');
            const financeReportToday = document.getElementById('finance-report-today');
            const financeReportMonth = document.getElementById('finance-report-month');
            const financeReportRange = document.getElementById('finance-report-range');
            const financeReportGenerate = document.getElementById('finance-report-generate');
            const financeReportExport = document.getElementById('finance-report-export');
            const financeReportIncomes = document.getElementById('finance-report-incomes');
            const financeReportExpenses = document.getElementById('finance-report-expenses');
            const financeReportCards = document.getElementById('finance-report-cards');
            const financeReportModalEl = document.getElementById('financeReportModal');
            const financeReportMonthInput = document.getElementById('finance-report-month-input');
            const financeReportApply = document.getElementById('finance-report-apply');
            const financeReportModal = new bootstrap.Modal(financeReportModalEl);
            const shoppingListName = document.getElementById('shopping-list-name');
            const shoppingListAdd = document.getElementById('shopping-list-add');
            const shoppingListsContainer = document.getElementById('shopping-lists');
            const shoppingSuggestionsEl = document.getElementById('shopping-suggestions');
            const financeEntryModal = new bootstrap.Modal(financeEntryModalEl);
            const financeEntrySections = document.querySelectorAll('.finance-entry-section');
            let timeoutId;
            let todayKey = '';
            let currentDayDate;
            let currentDayKey = '';
            let calendarDate;
            let currentMonthDate;
            let currentYearDate;
            let financeMonthDate;
            let tasks = [];
            let currentWeekStart;
            let currentTaskRef = null;
            let modalDraft = null;
            let createTaskContext = null;
            let createEditTaskId = null;
            let recurringItems = [];
            let recurringDone = {};
            let weatherCities = [];
            let selectedWeatherCityId = '';
            let clockOffsetMs = 0;
            let financeExpenses = [];
            let financeIncomes = [];
            let financeInstallments = [];
            let financeRecurring = [];
            let financeRecurringPayments = {};
            let financeCards = [];
            let financeCardPayments = {};
            let financeSavings = {};
            let financePaymentContext = null;
            let financeRecurringEditId = null;
            let financeReportMonthDate;
            let shoppingLists = [];
            let shoppingSuggestions = [];

            function formatTime(date) {
                return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            }

            function formatDate(date) {
                return date.toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long'
                });
            }


            function formatDateKey(year, monthIndex, day) {
                const month = String(monthIndex).padStart(2, '0');
                const dayValue = String(day).padStart(2, '0');
                return `${year}-${month}-${dayValue}`;
            }

            function formatShortDate(dateKey) {
                const parts = dateKey.split('-').map(Number);
                if (parts.length !== 3 || parts.some(Number.isNaN)) {
                    return dateKey;
                }
                const [, month, day] = parts;
                return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
            }

            function showSavedFeedback() {
                saveStatus.style.opacity = '1';
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    saveStatus.style.opacity = '0';
                }, 2000);
            }

            function updateLastSaved() {
                const now = new Date();
                const timeText = formatTime(now);
                lastSaved.textContent = `Salvo às ${timeText}`;
                localStorage.setItem('last-saved', now.toISOString());
            }

            function saveField(id, value) {
                localStorage.setItem(id, value);
                showSavedFeedback();
                updateLastSaved();
            }

            function loadField(id) {
                const element = document.getElementById(id);
                if (!element) {
                    return;
                }
                const savedData = localStorage.getItem(id);
                if (savedData !== null) {
                    if (element.type === 'select-one') {
                        element.value = savedData;
                    } else {
                        element.value = savedData;
                    }
                }
            }

            function renderChecklist(containerId, items, filter = 'all') {
                const container = document.getElementById(containerId);
                container.innerHTML = '';

                const filtered = items.filter(item => {
                    if (filter === 'pending') {
                        return !item.done;
                    }
                    if (filter === 'done') {
                        return item.done;
                    }
                    return true;
                });

                if (filtered.length === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = 'Nada por aqui ainda.';
                    container.appendChild(empty);
                    return;
                }

                filtered.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'checklist-item' + (item.done ? ' completed' : '');

                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = item.done;
                    checkbox.addEventListener('change', () => {
                        items[index].done = checkbox.checked;
                        if (containerId === 'monthly-checklist') {
                            saveMonthlyChecklist(items);
                        } else {
                            saveChecklist(containerId, items);
                        }
                        renderChecklist(containerId, items, currentFilters[containerId]);
                    });

                    const text = document.createElement('span');
                    text.textContent = item.text;

                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'tool-btn';
                    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
                    deleteBtn.addEventListener('click', () => {
                        items.splice(index, 1);
                        if (containerId === 'monthly-checklist') {
                            saveMonthlyChecklist(items);
                        } else {
                            saveChecklist(containerId, items);
                        }
                        renderChecklist(containerId, items, currentFilters[containerId]);
                        if (containerId === 'monthly-checklist') {
                            renderMonthlySummary();
                        }
                    });

                    row.appendChild(checkbox);
                    row.appendChild(text);
                    row.appendChild(deleteBtn);
                    container.appendChild(row);
                });
            }

            function renderMonthlySummary() {
                const container = document.getElementById('monthly-summary');
                if (!container) {
                    return;
                }
                if (!calendarDate) {
                    return;
                }
                container.innerHTML = '';
                const year = currentMonthDate.getFullYear();
                const month = currentMonthDate.getMonth();
                const monthItems = tasks
                    .filter(task => {
                        const parsed = parseDateKey(task.dateKey);
                        if (!parsed) {
                            return false;
                        }
                        return parsed.year === year
                            && parsed.month === (month + 1)
                            && (task.category === 'weekly' || task.category === 'calendar');
                    })
                    .sort((a, b) => {
                        if (a.dateKey !== b.dateKey) {
                            return a.dateKey.localeCompare(b.dateKey);
                        }
                        return sortTasks(a, b);
                    });

                if (!monthItems.length) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = 'Nenhum item no mês.';
                    container.appendChild(empty);
                    return;
                }
                monthItems.forEach(item => {
                    const row = document.createElement('div');
                    row.className = 'checklist-item' + (item.done ? ' completed' : '');

                    const text = document.createElement('span');
                    const timeLabel = formatTimeRange(item);
                    const dateLabel = formatShortDate(item.dateKey);
                    const prefix = formatCalendarLabel(item.category);
                    text.textContent = timeLabel
                        ? `${dateLabel} • ${timeLabel} • ${prefix}: ${item.text}`
                        : `${dateLabel} • ${prefix}: ${item.text}`;

                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'tool-btn';
                    deleteBtn.innerHTML = '<i class=\"fas fa-trash\"></i>';
                    deleteBtn.addEventListener('click', () => {
                        tasks = tasks.filter(task => task.id !== item.id);
                        saveTasks();
                        refreshAllViews();
                    });

                    row.appendChild(text);
                    row.appendChild(deleteBtn);
                    container.appendChild(row);
                });
            }

            function saveChecklist(containerId, items) {
                localStorage.setItem(containerId, JSON.stringify(items));
                showSavedFeedback();
                updateLastSaved();
            }

            function loadChecklist(containerId, storageKey) {
                const key = storageKey || containerId;
                const stored = localStorage.getItem(key);
                if (stored) {
                    try {
                        return JSON.parse(stored);
                    } catch (error) {
                        return [];
                    }
                }
                return [];
            }

            function generateId() {
                return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
            }

            function normalizeLegacyTask(task, dateKey, category) {
                return {
                    id: task.id || generateId(),
                    text: task.text || '',
                    dateKey,
                    category,
                    done: Boolean(task.done),
                    desc: task.desc || '',
                    images: Array.isArray(task.images) ? task.images : [],
                    startTime: task.startTime || '',
                    endTime: task.endTime || ''
                };
            }

            function loadRecurringItems() {
                const stored = localStorage.getItem('recurring-items');
                if (!stored) {
                    return [];
                }
                try {
                    const parsed = JSON.parse(stored);
                    return Array.isArray(parsed) ? parsed : [];
                } catch (error) {
                    return [];
                }
            }

            function saveRecurringItems(items) {
                localStorage.setItem('recurring-items', JSON.stringify(items));
                showSavedFeedback();
                updateLastSaved();
            }

            function loadRecurringDone() {
                const stored = localStorage.getItem('recurring-done');
                if (!stored) {
                    return {};
                }
                try {
                    return JSON.parse(stored);
                } catch (error) {
                    return {};
                }
            }

            function saveRecurringDone(doneMap) {
                localStorage.setItem('recurring-done', JSON.stringify(doneMap));
                showSavedFeedback();
                updateLastSaved();
            }

            function renderRecurring() {
                const container = document.getElementById('daily-recurring-list');
                const items = recurringItems;
                const doneSet = new Set(recurringDone[currentDayKey] || []);
                container.innerHTML = '';

                const weekday = currentDayDate.getDay() === 0 ? 7 : currentDayDate.getDay();
                const visible = items.filter(item => {
                    const matchDay = !item.days || item.days.length === 0 || item.days.includes(weekday);
                    return matchDay && !doneSet.has(item.id);
                });
                if (!visible.length) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = 'Tudo concluído hoje.';
                    container.appendChild(empty);
                    return;
                }

                visible.forEach(item => {
                    const row = document.createElement('div');
                    row.className = 'checklist-item';

                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = false;
                    checkbox.addEventListener('change', () => {
                        if (checkbox.checked) {
                            const updated = new Set(recurringDone[currentDayKey] || []);
                            updated.add(item.id);
                            recurringDone[currentDayKey] = Array.from(updated);
                            saveRecurringDone(recurringDone);
                            renderRecurring();
                        }
                    });

                    const text = document.createElement('span');
                    text.textContent = item.text;

                    const editBtn = document.createElement('button');
                    editBtn.className = 'tool-btn';
                    editBtn.innerHTML = '<i class="fas fa-pen"></i>';
                    editBtn.addEventListener('click', () => {
                        openRecurringManager(item.id);
                    });

                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'tool-btn';
                    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
                    deleteBtn.addEventListener('click', () => {
                        recurringItems = recurringItems.filter(entry => entry.id !== item.id);
                        Object.keys(recurringDone).forEach(dateKey => {
                            recurringDone[dateKey] = (recurringDone[dateKey] || []).filter(id => id !== item.id);
                            if (recurringDone[dateKey].length === 0) {
                                delete recurringDone[dateKey];
                            }
                        });
                        saveRecurringItems(recurringItems);
                        saveRecurringDone(recurringDone);
                        renderRecurring();
                    });

                    row.appendChild(checkbox);
                    row.appendChild(text);
                    row.appendChild(editBtn);
                    row.appendChild(deleteBtn);
                    container.appendChild(row);
                });
            }

            function addRecurringItem() {
                const input = document.getElementById('daily-recurring-input');
                const text = input.value.trim();
                if (!text) {
                    return;
                }
                const dayInputs = Array.from(document.querySelectorAll('#recurring-weekdays input:checked'));
                const days = dayInputs.map(inputEl => Number(inputEl.value)).filter(Number.isFinite);
                recurringItems.push({ id: generateId(), text, days });
                input.value = '';
                dayInputs.forEach(inputEl => {
                    inputEl.checked = false;
                });
                saveRecurringItems(recurringItems);
                renderRecurring();
            }

            function getWeekdayLabel(value) {
                const map = {
                    1: 'Seg',
                    2: 'Ter',
                    3: 'Qua',
                    4: 'Qui',
                    5: 'Sex',
                    6: 'Sáb',
                    7: 'Dom'
                };
                return map[value] || value;
            }

            function renderRecurringManager(highlightId) {
                recurringManagerList.innerHTML = '';
                if (!recurringItems.length) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = 'Nenhum recorrente cadastrado.';
                    recurringManagerList.appendChild(empty);
                    return;
                }
                recurringItems.forEach(item => {
                    const row = document.createElement('div');
                    row.className = 'checklist-item';
                    row.dataset.id = item.id;
                    if (item.id === highlightId) {
                        row.classList.add('recurring-highlight');
                    }

                    const name = document.createElement('input');
                    name.type = 'text';
                    name.className = 'form-control';
                    name.value = item.text;
                    name.addEventListener('change', () => {
                        item.text = name.value.trim() || item.text;
                        saveRecurringItems(recurringItems);
                        renderRecurring();
                    });

                    const daysWrap = document.createElement('div');
                    daysWrap.className = 'd-flex gap-1 flex-wrap';
                    [1,2,3,4,5,6,7].forEach(day => {
                        const label = document.createElement('label');
                        label.className = 'badge-soft';
                        const checkbox = document.createElement('input');
                        checkbox.type = 'checkbox';
                        checkbox.value = day;
                        checkbox.checked = (item.days || []).includes(day);
                        checkbox.addEventListener('change', () => {
                            const current = new Set(item.days || []);
                            if (checkbox.checked) {
                                current.add(day);
                            } else {
                                current.delete(day);
                            }
                            item.days = Array.from(current);
                            saveRecurringItems(recurringItems);
                            renderRecurring();
                        });
                        label.appendChild(checkbox);
                        label.appendChild(document.createTextNode(` ${getWeekdayLabel(day)}`));
                        daysWrap.appendChild(label);
                    });

                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'tool-btn';
                    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
                    deleteBtn.addEventListener('click', () => {
                        recurringItems = recurringItems.filter(entry => entry.id !== item.id);
                        Object.keys(recurringDone).forEach(dateKey => {
                            recurringDone[dateKey] = (recurringDone[dateKey] || []).filter(id => id !== item.id);
                            if (recurringDone[dateKey].length === 0) {
                                delete recurringDone[dateKey];
                            }
                        });
                        saveRecurringItems(recurringItems);
                        saveRecurringDone(recurringDone);
                        renderRecurring();
                        renderRecurringManager();
                    });

                    const column = document.createElement('div');
                    column.className = 'flex-grow-1';
                    column.appendChild(name);
                    column.appendChild(daysWrap);

                    row.appendChild(column);
                    row.appendChild(deleteBtn);
                    recurringManagerList.appendChild(row);
                });
                if (highlightId) {
                    const target = recurringManagerList.querySelector(`[data-id="${highlightId}"]`);
                    if (target) {
                        target.scrollIntoView({ block: 'center', behavior: 'smooth' });
                    }
                }
            }

            function openRecurringManager(highlightId) {
                renderRecurringManager(highlightId);
                recurringModal.show();
            }

            function migrateLegacyTasks() {
                const migrated = [];
                const dailyStored = localStorage.getItem('daily-tasks');
                if (dailyStored) {
                    try {
                        const dailyData = JSON.parse(dailyStored);
                        Object.entries(dailyData).forEach(([dateKey, categories]) => {
                            ['top3', 'quick', 'blocks'].forEach(category => {
                                const list = categories[category] || [];
                                list.forEach(task => {
                                    migrated.push(normalizeLegacyTask(task, dateKey, category));
                                });
                            });
                        });
                    } catch (error) {
                        // ignore invalid legacy data
                    }
                }

                const weeklyStored = localStorage.getItem('weekly-tasks');
                if (weeklyStored) {
                    try {
                        const weeklyData = JSON.parse(weeklyStored);
                        Object.entries(weeklyData).forEach(([dateKey, list]) => {
                            (list || []).forEach(task => {
                                migrated.push(normalizeLegacyTask(task, dateKey, 'weekly'));
                            });
                        });
                    } catch (error) {
                        // ignore invalid legacy data
                    }
                }

                const calendarStored = localStorage.getItem('calendar-events');
                if (calendarStored) {
                    try {
                        const calendarData = JSON.parse(calendarStored);
                        Object.entries(calendarData).forEach(([dateKey, list]) => {
                            (list || []).forEach(text => {
                                migrated.push({
                                    id: generateId(),
                                    text,
                                    dateKey,
                                    category: 'calendar',
                                    done: false,
                                    desc: '',
                                    images: [],
                                    startTime: '',
                                    endTime: ''
                                });
                            });
                        });
                        localStorage.removeItem('calendar-events');
                    } catch (error) {
                        // ignore invalid legacy data
                    }
                }
                return migrated;
            }

            function loadTasks() {
                const stored = localStorage.getItem('tasks-v2');
                if (stored) {
                    try {
                        const parsed = JSON.parse(stored);
                        return Array.isArray(parsed) ? parsed : [];
                    } catch (error) {
                        return [];
                    }
                }
                const migrated = migrateLegacyTasks();
                if (migrated.length) {
                    localStorage.setItem('tasks-v2', JSON.stringify(migrated));
                }
                return migrated;
            }

            function saveTasks() {
                localStorage.setItem('tasks-v2', JSON.stringify(tasks));
                showSavedFeedback();
                updateLastSaved();
            }

            function findTaskById(taskId) {
                return tasks.find(task => task.id === taskId) || null;
            }

            function getTasksByDate(dateKey) {
                return tasks.filter(task => task.dateKey === dateKey);
            }

            function getTasksByDateAndCategory(dateKey, category) {
                return tasks.filter(task => task.dateKey === dateKey && task.category === category);
            }

            function getTasksByDateAndCategories(dateKey, categories) {
                const set = new Set(categories);
                return tasks.filter(task => task.dateKey === dateKey && set.has(task.category));
            }

            function formatCategoryLabel(category) {
                const mapping = {
                    top3: 'Top 3',
                    quick: 'Rápida',
                    blocks: 'Blocos',
                    weekly: 'Semanal',
                    yearly: 'Anual'
                };
                return mapping[category] || category;
            }

            function formatCalendarLabel(category) {
                const mapping = {
                    top3: 'Top3',
                    quick: 'Rápida',
                    blocks: 'Bloco',
                    weekly: 'Sem',
                    calendar: 'Agenda',
                    yearly: 'Anual'
                };
                return mapping[category] || category;
            }

            function parseLocalDate(dateString) {
                if (!dateString || typeof dateString !== 'string') {
                    return new Date();
                }
                const [year, month, day] = dateString.split('-').map(Number);
                if (!year || !month || !day) {
                    return new Date(dateString);
                }
                return new Date(year, month - 1, day);
            }

            function isOverdueTask(task) {
                return task.dateKey < currentDayKey && !task.done;
            }

            function timeToMinutes(timeValue) {
                if (!timeValue || typeof timeValue !== 'string') {
                    return null;
                }
                const parts = timeValue.split(':');
                if (parts.length !== 2) {
                    return null;
                }
                const hours = Number(parts[0]);
                const minutes = Number(parts[1]);
                if (Number.isNaN(hours) || Number.isNaN(minutes)) {
                    return null;
                }
                return hours * 60 + minutes;
            }

            function formatTimeRange(task) {
                if (task.startTime && task.endTime) {
                    return `${task.startTime}-${task.endTime}`;
                }
                if (task.startTime) {
                    return task.startTime;
                }
                if (task.endTime) {
                    return task.endTime;
                }
                return '';
            }

            function sortTasks(a, b) {
                const aTime = timeToMinutes(a.startTime) ?? timeToMinutes(a.endTime);
                const bTime = timeToMinutes(b.startTime) ?? timeToMinutes(b.endTime);
                const aHas = aTime !== null;
                const bHas = bTime !== null;
                if (aHas && bHas && aTime !== bTime) {
                    return aTime - bTime;
                }
                if (aHas !== bHas) {
                    return aHas ? -1 : 1;
                }
                return a.text.localeCompare(b.text);
            }

            function normalizeTimeValue(value) {
                const minutes = timeToMinutes(value);
                if (minutes === null) {
                    return '';
                }
                const hours = String(Math.floor(minutes / 60)).padStart(2, '0');
                const mins = String(minutes % 60).padStart(2, '0');
                return `${hours}:${mins}`;
            }

            function loadWeatherCities() {
                const stored = localStorage.getItem('weather-cities');
                if (!stored) {
                    return [];
                }
                try {
                    const parsed = JSON.parse(stored);
                    return Array.isArray(parsed) ? parsed : [];
                } catch (error) {
                    return [];
                }
            }

            function saveWeatherCities(cities) {
                localStorage.setItem('weather-cities', JSON.stringify(cities));
            }

            function loadSelectedWeatherCity() {
                return localStorage.getItem('weather-city-selected') || '';
            }

            function saveSelectedWeatherCity(cityId) {
                localStorage.setItem('weather-city-selected', cityId);
            }

            function weatherCodeToText(code) {
                const map = {
                    0: 'Céu limpo',
                    1: 'Poucas nuvens',
                    2: 'Parcialmente nublado',
                    3: 'Nublado',
                    45: 'Nevoeiro',
                    48: 'Nevoeiro gelado',
                    51: 'Garoa fraca',
                    53: 'Garoa moderada',
                    55: 'Garoa intensa',
                    61: 'Chuva fraca',
                    63: 'Chuva moderada',
                    65: 'Chuva intensa',
                    71: 'Neve fraca',
                    73: 'Neve moderada',
                    75: 'Neve intensa',
                    80: 'Pancadas fracas',
                    81: 'Pancadas moderadas',
                    82: 'Pancadas fortes',
                    95: 'Trovoadas',
                    96: 'Trovoadas com granizo',
                    99: 'Trovoadas fortes'
                };
                return map[code] || 'Tempo instável';
            }

            function renderWeatherCities() {
                weatherCitySelect.innerHTML = '';
                if (!weatherCities.length) {
                    const option = document.createElement('option');
                    option.value = '';
                    option.textContent = 'Nenhuma cidade';
                    weatherCitySelect.appendChild(option);
                    weatherRemove.disabled = true;
                    return;
                }
                weatherRemove.disabled = false;
                weatherCities.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city.id;
                    option.textContent = `${city.name}, ${city.country}`;
                    weatherCitySelect.appendChild(option);
                });
                if (!selectedWeatherCityId || !weatherCities.find(city => city.id === selectedWeatherCityId)) {
                    selectedWeatherCityId = weatherCities[0].id;
                }
                weatherCitySelect.value = selectedWeatherCityId;
                saveSelectedWeatherCity(selectedWeatherCityId);
            }

            function renderWeatherStatus(message, isError) {
                weatherStatus.textContent = message || '';
                weatherStatus.style.color = isError ? '#d63031' : 'var(--muted-text)';
            }

            function renderWeatherCards(dates, minTemps, maxTemps, codes) {
                weatherCards.innerHTML = '';
                for (let i = 0; i < Math.min(3, dates.length); i++) {
                    const card = document.createElement('div');
                    card.className = 'weather-card';
                    const dateLabel = parseLocalDate(dates[i]).toLocaleDateString('pt-BR', {
                        weekday: 'short',
                        day: '2-digit',
                        month: '2-digit'
                    });
                    card.innerHTML = `
                        <strong>${dateLabel}</strong>
                        ${weatherCodeToText(codes[i])}<br>
                        ${Math.round(minTemps[i])}°C / ${Math.round(maxTemps[i])}°C
                    `;
                    weatherCards.appendChild(card);
                }
            }

            async function fetchWeatherForCity(city) {
                if (!city) {
                    return;
                }
                renderWeatherStatus('Carregando previsão...', false);
                weatherCards.innerHTML = '';
                try {
                    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
                    const response = await fetch(url);
                    const data = await response.json();
                    if (!data.daily) {
                        throw new Error('Resposta inválida');
                    }
                    renderWeatherCards(
                        data.daily.time,
                        data.daily.temperature_2m_min,
                        data.daily.temperature_2m_max,
                        data.daily.weathercode
                    );
                    renderWeatherStatus(`Atualizado para ${city.name}`, false);
                } catch (error) {
                    renderWeatherStatus('Não foi possível carregar a previsão.', true);
                }
            }

            async function searchWeatherCity() {
                const query = weatherCityInput.value.trim();
                if (!query) {
                    return;
                }
                renderWeatherStatus('Buscando cidades...', false);
                weatherResults.innerHTML = '';
                try {
                    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=pt&format=json`;
                    const response = await fetch(url);
                    const data = await response.json();
                    const results = data.results || [];
                    if (!results.length) {
                        renderWeatherStatus('Nenhuma cidade encontrada.', true);
                        return;
                    }
                    renderWeatherStatus('Selecione uma cidade para adicionar.', false);
                    results.forEach(item => {
                        const row = document.createElement('div');
                        row.className = 'weather-result';
                        const label = document.createElement('span');
                        label.textContent = `${item.name}, ${item.country}`;
                        const addBtn = document.createElement('button');
                        addBtn.className = 'tool-btn';
                        addBtn.textContent = 'Adicionar';
                        addBtn.addEventListener('click', () => {
                            const city = {
                                id: `${item.name}-${item.latitude}-${item.longitude}`,
                                name: item.name,
                                country: item.country,
                                lat: item.latitude,
                                lon: item.longitude
                            };
                            if (!weatherCities.find(existing => existing.id === city.id)) {
                                weatherCities.push(city);
                                saveWeatherCities(weatherCities);
                            }
                            selectedWeatherCityId = city.id;
                            saveSelectedWeatherCity(selectedWeatherCityId);
                            renderWeatherCities();
                            fetchWeatherForCity(city);
                            weatherResults.innerHTML = '';
                            weatherCityInput.value = '';
                        });
                        row.appendChild(label);
                        row.appendChild(addBtn);
                        weatherResults.appendChild(row);
                    });
                } catch (error) {
                    renderWeatherStatus('Erro ao buscar cidades.', true);
                }
            }

            function dateKeyToInputValue(dateKey) {
                return dateKey;
            }

            function inputValueToDateKey(value) {
                return value;
            }

            function parseDateKey(dateKey) {
                const parts = dateKey.split('-').map(Number);
                if (parts.length !== 3 || parts.some(Number.isNaN)) {
                    return null;
                }
                return { year: parts[0], month: parts[1] };
            }

            function formatMonthYear(date) {
                return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
            }

            function formatMoney(cents) {
                const value = Number.isFinite(cents) ? cents / 100 : 0;
                return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            }

            function parseMoney(value) {
                const numberValue = Number(value);
                if (!Number.isFinite(numberValue)) {
                    return 0;
                }
                return Math.round(numberValue * 100);
            }

            function formatMonthKey(date) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                return `${year}-${month}`;
            }

            function parseMonthKey(monthKey) {
                const parts = monthKey.split('-').map(Number);
                if (parts.length !== 2 || parts.some(Number.isNaN)) {
                    return new Date();
                }
                return new Date(parts[0], parts[1] - 1, 1);
            }

            function addMonths(date, offset) {
                return new Date(date.getFullYear(), date.getMonth() + offset, 1);
            }

            function loadFinanceArray(key, fallback = []) {
                const stored = localStorage.getItem(key);
                if (!stored) {
                    return fallback;
                }
                try {
                    const parsed = JSON.parse(stored);
                    return Array.isArray(parsed) ? parsed : fallback;
                } catch (error) {
                    return fallback;
                }
            }

            function loadFinanceObject(key, fallback = {}) {
                const stored = localStorage.getItem(key);
                if (!stored) {
                    return fallback;
                }
                try {
                    const parsed = JSON.parse(stored);
                    return parsed && typeof parsed === 'object' ? parsed : fallback;
                } catch (error) {
                    return fallback;
                }
            }

            function saveFinanceArray(key, value) {
                localStorage.setItem(key, JSON.stringify(value));
            }

            function saveFinanceObject(key, value) {
                localStorage.setItem(key, JSON.stringify(value));
            }

            function getMonthKeyFromDateKey(dateKey) {
                if (!dateKey || typeof dateKey !== 'string') {
                    return '';
                }
                return dateKey.slice(0, 7);
            }

            function compareMonthKeys(a, b) {
                if (a === b) {
                    return 0;
                }
                return a < b ? -1 : 1;
            }

            function normalizeMonthKey(value) {
                if (!value) {
                    return '';
                }
                return value.slice(0, 7);
            }

            function splitInstallmentAmounts(totalCents, count) {
                if (!count || count <= 0) {
                    return [];
                }
                const base = Math.floor(totalCents / count);
                const remainder = totalCents % count;
                return Array.from({ length: count }, (_, index) => base + (index < remainder ? 1 : 0));
            }

            function getCardById(cardId) {
                return financeCards.find(card => card.id === cardId) || null;
            }

            function getInstallmentSchedule(item) {
                const card = getCardById(item.cardId);
                const purchaseDate = parseLocalDate(item.purchaseDate);
                let startMonth = new Date(purchaseDate.getFullYear(), purchaseDate.getMonth(), 1);
                const closingDay = card ? Math.min(Math.max(Number(card.closingDay) || 1, 1), 31) : 31;
                if (purchaseDate.getDate() >= closingDay) {
                    startMonth = addMonths(startMonth, 1);
                }
                const amounts = splitInstallmentAmounts(item.totalCents, item.installmentCount);
                return amounts.map((amountCents, index) => {
                    const monthDate = addMonths(startMonth, index);
                    return {
                        id: item.id,
                        description: item.description,
                        cardId: item.cardId,
                        installmentNumber: index + 1,
                        installmentCount: item.installmentCount,
                        monthKey: formatMonthKey(monthDate),
                        amountCents
                    };
                });
            }

            function getInstallmentsForMonth(monthKey) {
                const list = [];
                financeInstallments.forEach(item => {
                    getInstallmentSchedule(item).forEach(entry => {
                        if (entry.monthKey === monthKey) {
                            list.push(entry);
                        }
                    });
                });
                return list;
            }

            function getRecurringPayment(monthKey, billId) {
                if (!financeRecurringPayments[monthKey]) {
                    return null;
                }
                return financeRecurringPayments[monthKey][billId] || null;
            }

            function getCardPayment(monthKey, cardId) {
                if (!financeCardPayments[monthKey]) {
                    return null;
                }
                return financeCardPayments[monthKey][cardId] || null;
            }

            function setRecurringPayment(monthKey, billId, payment) {
                if (!financeRecurringPayments[monthKey]) {
                    financeRecurringPayments[monthKey] = {};
                }
                if (payment) {
                    financeRecurringPayments[monthKey][billId] = payment;
                } else {
                    delete financeRecurringPayments[monthKey][billId];
                }
                saveFinanceObject('finance-recurring-payments', financeRecurringPayments);
            }

            function setCardPayment(monthKey, cardId, payment) {
                if (!financeCardPayments[monthKey]) {
                    financeCardPayments[monthKey] = {};
                }
                if (payment) {
                    financeCardPayments[monthKey][cardId] = payment;
                } else {
                    delete financeCardPayments[monthKey][cardId];
                }
                saveFinanceObject('finance-card-payments', financeCardPayments);
            }

            function getMonthExpenseTotal(monthKey) {
                return financeExpenses
                    .filter(item => getMonthKeyFromDateKey(item.dateKey) === monthKey)
                    .reduce((sum, item) => sum + item.amountCents, 0);
            }

            function getMonthIncomeTotal(monthKey) {
                return financeIncomes
                    .filter(item => getMonthKeyFromDateKey(item.dateKey) === monthKey)
                    .reduce((sum, item) => sum + item.amountCents, 0);
            }

            function getMonthInstallmentTotal(monthKey) {
                return getInstallmentsForMonth(monthKey).reduce((sum, item) => sum + item.amountCents, 0);
            }

            function getMonthRecurringTotal(monthKey, onlyPaid) {
                const activeBills = financeRecurring.filter(bill => isRecurringActiveForMonth(bill, monthKey));
                if (onlyPaid) {
                    const paid = financeRecurringPayments[monthKey] || {};
                    return Object.keys(paid).reduce((sum, billId) => {
                        const bill = activeBills.find(item => item.id === billId);
                        if (!bill) {
                            return sum;
                        }
                        const payment = paid[billId];
                        return sum + (payment?.amountCents ?? bill.amountCents);
                    }, 0);
                }
                return activeBills.reduce((sum, bill) => sum + bill.amountCents, 0);
            }

            function getMonthTotal(monthKey) {
                return getMonthExpenseTotal(monthKey) + getMonthRecurringTotal(monthKey, true) + getMonthCardPaymentTotal(monthKey);
            }

            function getMonthProjectedTotal(monthKey) {
                return getMonthExpenseTotal(monthKey) + getMonthInstallmentTotal(monthKey) + getMonthRecurringTotal(monthKey, false);
            }

            function getMonthCardPaymentTotal(monthKey) {
                const payments = financeCardPayments[monthKey] || {};
                return Object.values(payments).reduce((sum, payment) => sum + (payment?.amountCents || 0), 0);
            }

            function renderFinanceEmpty(container, message) {
                container.innerHTML = '';
                const empty = document.createElement('div');
                empty.className = 'section-subtitle';
                empty.textContent = message;
                container.appendChild(empty);
            }

            function renderFinanceCardsSelect() {
                financeInstallCard.innerHTML = '';
                if (!financeCards.length) {
                    const option = document.createElement('option');
                    option.value = '';
                    option.textContent = 'Cadastre um cartão';
                    financeInstallCard.appendChild(option);
                    financeInstallCard.disabled = true;
                    return;
                }
                financeInstallCard.disabled = false;
                financeCards.forEach(card => {
                    const option = document.createElement('option');
                    option.value = card.id;
                    option.textContent = `${card.name} (fecha dia ${card.closingDay}, vence dia ${card.dueDay})`;
                    financeInstallCard.appendChild(option);
                });
            }

            function renderFinanceCardsList() {
                if (!financeCards.length) {
                    renderFinanceEmpty(financeCardList, 'Nenhum cartão cadastrado.');
                    return;
                }
                financeCardList.innerHTML = '';
                financeCardList.className = 'finance-list';
                financeCards.forEach(card => {
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${card.name}</div>
                        <div class="finance-item-meta">Fecha dia ${String(card.closingDay).padStart(2, '0')} • Vence dia ${String(card.dueDay).padStart(2, '0')}</div>
                    `;
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    const remove = document.createElement('button');
                    remove.className = 'tool-btn';
                    remove.innerHTML = '<i class="fas fa-trash"></i>';
                    remove.addEventListener('click', () => {
                        financeCards = financeCards.filter(item => item.id !== card.id);
                        saveFinanceArray('finance-cards', financeCards);
                        renderFinance();
                    });
                    actions.appendChild(remove);
                    item.appendChild(info);
                    item.appendChild(actions);
                    financeCardList.appendChild(item);
                });
            }

            function renderFinanceRecurringList() {
                if (!financeRecurring.length) {
                    renderFinanceEmpty(financeRecurringList, 'Nenhuma conta recorrente cadastrada.');
                    return;
                }
                financeRecurringList.innerHTML = '';
                financeRecurringList.className = 'finance-list';
                financeRecurring.forEach(bill => {
                    const startLabel = bill.startMonth ? `Início ${formatMonthYear(parseMonthKey(bill.startMonth))}` : 'Sem início definido';
                    const endLabel = bill.endMonth ? `Término ${formatMonthYear(parseMonthKey(bill.endMonth))}` : 'Sem término definido';
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    const financingBadge = bill.endMonth || bill.totalMonths ? '<span class="finance-tag finance-tag-inline">Financiamento</span>' : '';
                    info.innerHTML = `
                        <div class="finance-item-title">${bill.name}</div>
                        <div class="finance-item-meta">Vence dia ${String(bill.dueDay).padStart(2, '0')} • ${startLabel} • ${endLabel} ${financingBadge}</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(bill.amountCents);
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    const edit = document.createElement('button');
                    edit.className = 'tool-btn';
                    edit.innerHTML = '<i class="fas fa-pen"></i>';
                    edit.addEventListener('click', () => openFinanceRecurringEdit(bill));
                    actions.appendChild(edit);
                    const remove = document.createElement('button');
                    remove.className = 'tool-btn';
                    remove.innerHTML = '<i class="fas fa-trash"></i>';
                    remove.addEventListener('click', () => {
                        financeRecurring = financeRecurring.filter(item => item.id !== bill.id);
                        saveFinanceArray('finance-recurring', financeRecurring);
                        renderFinance();
                    });
                    actions.appendChild(remove);
                    const right = document.createElement('div');
                    right.className = 'd-flex align-items-center gap-2';
                    right.appendChild(amount);
                    right.appendChild(actions);
                    item.appendChild(info);
                    item.appendChild(right);
                    financeRecurringList.appendChild(item);
                });
            }

            function renderFinanceExpenses() {
                const monthKey = formatMonthKey(financeMonthDate);
                const list = financeExpenses
                    .filter(item => getMonthKeyFromDateKey(item.dateKey) === monthKey)
                    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
                if (!list.length) {
                    renderFinanceEmpty(financeExpenseList, 'Nenhum gasto registrado para este mês.');
                    return;
                }
                financeExpenseList.innerHTML = '';
                financeExpenseList.className = 'finance-list';
                list.forEach(expense => {
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${expense.description}</div>
                        <div class="finance-item-meta">Dia ${formatShortDate(expense.dateKey)}</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(expense.amountCents);
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    const remove = document.createElement('button');
                    remove.className = 'tool-btn';
                    remove.innerHTML = '<i class="fas fa-trash"></i>';
                    remove.addEventListener('click', () => {
                        financeExpenses = financeExpenses.filter(item => item.id !== expense.id);
                        saveFinanceArray('finance-expenses', financeExpenses);
                        renderFinance();
                    });
                    actions.appendChild(remove);
                    const right = document.createElement('div');
                    right.className = 'd-flex align-items-center gap-2';
                    right.appendChild(amount);
                    right.appendChild(actions);
                    item.appendChild(info);
                    item.appendChild(right);
                    financeExpenseList.appendChild(item);
                });
            }

            function renderFinanceIncomes() {
                const monthKey = formatMonthKey(financeMonthDate);
                const list = financeIncomes
                    .filter(item => getMonthKeyFromDateKey(item.dateKey) === monthKey)
                    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
                if (!list.length) {
                    renderFinanceEmpty(financeIncomeList, 'Nenhuma entrada registrada para este mês.');
                    return;
                }
                financeIncomeList.innerHTML = '';
                financeIncomeList.className = 'finance-list';
                list.forEach(income => {
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${income.description}</div>
                        <div class="finance-item-meta">Dia ${formatShortDate(income.dateKey)}</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(income.amountCents);
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    const remove = document.createElement('button');
                    remove.className = 'tool-btn';
                    remove.innerHTML = '<i class="fas fa-trash"></i>';
                    remove.addEventListener('click', () => {
                        financeIncomes = financeIncomes.filter(item => item.id !== income.id);
                        saveFinanceArray('finance-incomes', financeIncomes);
                        renderFinance();
                    });
                    actions.appendChild(remove);
                    const right = document.createElement('div');
                    right.className = 'd-flex align-items-center gap-2';
                    right.appendChild(amount);
                    right.appendChild(actions);
                    item.appendChild(info);
                    item.appendChild(right);
                    financeIncomeList.appendChild(item);
                });
            }

            function renderFinanceInstallments() {
                const monthKey = formatMonthKey(financeMonthDate);
                const list = getInstallmentsForMonth(monthKey);
                if (!list.length) {
                    renderFinanceEmpty(financeInstallmentList, 'Nenhuma parcela prevista para este mês.');
                    return;
                }
                financeInstallmentList.innerHTML = '';
                financeInstallmentList.className = 'finance-list';
                list.forEach(entry => {
                    const card = getCardById(entry.cardId);
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${entry.description}</div>
                        <div class="finance-item-meta">${card ? card.name : 'Cartão'} • Parcela ${entry.installmentNumber}/${entry.installmentCount} • Vence dia ${card ? String(card.dueDay).padStart(2, '0') : '--'}</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(entry.amountCents);
                    item.appendChild(info);
                    item.appendChild(amount);
                    financeInstallmentList.appendChild(item);
                });
            }

            function renderFinanceRecurringMonthList() {
                const monthKey = formatMonthKey(financeMonthDate);
                const activeBills = financeRecurring.filter(bill => isRecurringActiveForMonth(bill, monthKey));
                if (!activeBills.length) {
                    renderFinanceEmpty(financeRecurringMonthList, 'Nenhuma conta recorrente para este mês.');
                    return;
                }
                financeRecurringMonthList.innerHTML = '';
                financeRecurringMonthList.className = 'finance-list';
                activeBills.forEach(bill => {
                    const payment = getRecurringPayment(monthKey, bill.id);
                    const amountCents = payment?.amountCents ?? bill.amountCents;
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${bill.name}</div>
                        <div class="finance-item-meta">Vence dia ${String(bill.dueDay).padStart(2, '0')}</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(amountCents);
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    if (payment) {
                        const tag = document.createElement('span');
                        tag.className = 'finance-tag';
                        tag.textContent = 'Pago';
                        actions.appendChild(tag);
                        if (payment.receipt) {
                            const view = document.createElement('button');
                            view.className = 'tool-btn';
                            view.innerHTML = '<i class="fas fa-eye"></i>';
                            view.addEventListener('click', () => openFinanceReceipt(payment.receipt));
                            actions.appendChild(view);
                        }
                        const undo = document.createElement('button');
                        undo.className = 'tool-btn';
                        undo.innerHTML = '<i class="fas fa-undo"></i>';
                        undo.addEventListener('click', () => {
                            setRecurringPayment(monthKey, bill.id, null);
                            renderFinance();
                        });
                        actions.appendChild(undo);
                    } else {
                        const pay = document.createElement('button');
                        pay.className = 'tool-btn';
                        pay.innerHTML = '<i class="fas fa-check"></i> Pagar';
                        pay.addEventListener('click', () => openFinancePaymentModal({
                            type: 'recurring',
                            id: bill.id,
                            name: bill.name,
                            amountCents: bill.amountCents,
                            dueDay: bill.dueDay,
                            monthKey
                        }));
                        actions.appendChild(pay);
                    }
                    const right = document.createElement('div');
                    right.className = 'd-flex align-items-center gap-2';
                    right.appendChild(amount);
                    right.appendChild(actions);
                    item.appendChild(info);
                    item.appendChild(right);
                    financeRecurringMonthList.appendChild(item);
                });
            }

            function renderFinanceCardBills() {
                const monthKey = formatMonthKey(financeMonthDate);
                const installments = getInstallmentsForMonth(monthKey);
                if (!installments.length) {
                    return;
                }
                const emptyMessage = financeRecurringMonthList.querySelector('.section-subtitle');
                if (emptyMessage) {
                    financeRecurringMonthList.innerHTML = '';
                }
                const grouped = {};
                installments.forEach(item => {
                    if (!grouped[item.cardId]) {
                        grouped[item.cardId] = [];
                    }
                    grouped[item.cardId].push(item);
                });
                Object.entries(grouped).forEach(([cardId, items]) => {
                    const card = getCardById(cardId);
                    const total = items.reduce((sum, entry) => sum + entry.amountCents, 0);
                    const payment = getCardPayment(monthKey, cardId);
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">Fatura ${card ? card.name : 'Cartão'}</div>
                        <div class="finance-item-meta">Vence dia ${card ? String(card.dueDay).padStart(2, '0') : '--'} • ${items.length} itens</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(payment?.amountCents ?? total);
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    if (payment) {
                        const tag = document.createElement('span');
                        tag.className = 'finance-tag';
                        tag.textContent = 'Pago';
                        actions.appendChild(tag);
                        if (payment.receipt) {
                            const view = document.createElement('button');
                            view.className = 'tool-btn';
                            view.innerHTML = '<i class="fas fa-eye"></i>';
                            view.addEventListener('click', () => openFinanceReceipt(payment.receipt));
                            actions.appendChild(view);
                        }
                        const undo = document.createElement('button');
                        undo.className = 'tool-btn';
                        undo.innerHTML = '<i class="fas fa-undo"></i>';
                        undo.addEventListener('click', () => {
                            setCardPayment(monthKey, cardId, null);
                            renderFinance();
                        });
                        actions.appendChild(undo);
                    } else {
                        const pay = document.createElement('button');
                        pay.className = 'tool-btn';
                        pay.innerHTML = '<i class="fas fa-check"></i> Pagar';
                        pay.addEventListener('click', () => openFinancePaymentModal({
                            type: 'card',
                            monthKey,
                            cardId,
                            label: card ? card.name : 'Cartão',
                            dueDay: card?.dueDay,
                            amountCents: total
                        }));
                        actions.appendChild(pay);
                    }
                    const right = document.createElement('div');
                    right.className = 'd-flex align-items-center gap-2';
                    right.appendChild(amount);
                    right.appendChild(actions);
                    item.appendChild(info);
                    item.appendChild(right);
                    financeRecurringMonthList.appendChild(item);
                });
            }

            function renderFinanceMonthTotal() {
                const monthKey = formatMonthKey(financeMonthDate);
                const income = getMonthIncomeTotal(monthKey);
                const projected = getMonthProjectedTotal(monthKey);
                const realized = getMonthTotal(monthKey);
                const pending = projected - realized;
                financeMonthIncome.textContent = formatMoney(income);
                financeMonthProjected.textContent = formatMoney(projected);
                financeMonthRealized.textContent = formatMoney(realized);
                financeMonthPending.textContent = formatMoney(pending);
            }

            function renderFinanceInOutSummary() {
                if (!financeInOutSummary) {
                    return;
                }
                const monthKey = formatMonthKey(financeMonthDate);
                const income = getMonthIncomeTotal(monthKey);
                const projected = getMonthProjectedTotal(monthKey);
                const realized = getMonthExpenseTotal(monthKey) + getMonthRecurringTotal(monthKey, true) + getMonthCardPaymentTotal(monthKey);
                const pending = projected - realized;
                const balanceProjected = income - projected;
                const balanceRealized = income - realized;
                financeInOutSummary.innerHTML = '';
                const wrap = document.createElement('div');
                wrap.className = 'finance-grid';
                const rows = [
                    { label: 'Entradas', value: formatMoney(income) },
                    { label: 'Saídas projetadas', value: formatMoney(projected) },
                    { label: 'Saídas realizadas', value: formatMoney(realized) },
                    { label: 'Ainda a pagar', value: formatMoney(pending) },
                    { label: 'Saldo previsto', value: formatMoney(balanceProjected) },
                    { label: 'Saldo real', value: formatMoney(balanceRealized) }
                ];
                rows.forEach(rowData => {
                    const row = document.createElement('div');
                    row.className = 'finance-row';
                    const label = document.createElement('div');
                    label.innerHTML = `<strong>${rowData.label}</strong>`;
                    const value = document.createElement('div');
                    value.textContent = rowData.value;
                    row.appendChild(label);
                    row.appendChild(value);
                    wrap.appendChild(row);
                });
                financeInOutSummary.appendChild(wrap);
            }

            function renderFinanceNextMonthPreview() {
                if (!financeNextMonthPreview) {
                    return;
                }
                const nextMonthDate = addMonths(financeMonthDate, 1);
                const monthKey = formatMonthKey(nextMonthDate);
                const income = getMonthIncomeTotal(monthKey);
                const projected = getMonthProjectedTotal(monthKey);
                const balance = income - projected;
                financeNextMonthPreview.innerHTML = '';
                const wrap = document.createElement('div');
                wrap.className = 'finance-grid';
                const rows = [
                    { label: `Entradas (${formatMonthYear(nextMonthDate)})`, value: formatMoney(income) },
                    { label: 'Saídas projetadas', value: formatMoney(projected) },
                    { label: 'Saldo previsto', value: formatMoney(balance) }
                ];
                rows.forEach(rowData => {
                    const row = document.createElement('div');
                    row.className = 'finance-row';
                    const label = document.createElement('div');
                    label.innerHTML = `<strong>${rowData.label}</strong>`;
                    const value = document.createElement('div');
                    value.textContent = rowData.value;
                    row.appendChild(label);
                    row.appendChild(value);
                    wrap.appendChild(row);
                });
                financeNextMonthPreview.appendChild(wrap);
            }

            function renderFinanceReport() {
                if (!financeReportMonth) {
                    return;
                }
                if (!financeReportMonthDate) {
                    financeReportMonthDate = new Date(financeMonthDate);
                }
                const monthKey = formatMonthKey(financeReportMonthDate);
                financeReportMonth.textContent = formatMonthYear(financeReportMonthDate);
                financeReportRange.textContent = `Resumo de ${formatMonthYear(financeReportMonthDate)}`;

                const incomes = financeIncomes
                    .filter(item => getMonthKeyFromDateKey(item.dateKey) === monthKey)
                    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
                const expenses = financeExpenses
                    .filter(item => getMonthKeyFromDateKey(item.dateKey) === monthKey)
                    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
                const recurring = financeRecurring.filter(bill => isRecurringActiveForMonth(bill, monthKey));
                const installments = getInstallmentsForMonth(monthKey);

                const incomeTotal = incomes.reduce((sum, item) => sum + item.amountCents, 0);
                const expenseTotal = expenses.reduce((sum, item) => sum + item.amountCents, 0);
                const recurringTotal = recurring.reduce((sum, item) => {
                    const payment = getRecurringPayment(monthKey, item.id);
                    return sum + (payment?.amountCents ?? item.amountCents);
                }, 0);
                const cardTotal = installments.reduce((sum, item) => sum + item.amountCents, 0);

                financeReportIncomes.innerHTML = '';
                if (!incomes.length) {
                    renderFinanceEmpty(financeReportIncomes, 'Nenhuma entrada neste mês.');
                } else {
                    const list = document.createElement('div');
                    list.className = 'finance-list';
                    incomes.forEach(item => {
                        const row = document.createElement('div');
                        row.className = 'finance-item';
                        row.innerHTML = `
                            <div>
                                <div class="finance-item-title">${item.description}</div>
                                <div class="finance-item-meta">Dia ${formatShortDate(item.dateKey)}</div>
                            </div>
                            <div class="finance-item-amount">${formatMoney(item.amountCents)}</div>
                        `;
                        list.appendChild(row);
                    });
                    const total = document.createElement('div');
                    total.className = 'report-total mt-2';
                    total.textContent = `Total de entradas: ${formatMoney(incomeTotal)}`;
                    financeReportIncomes.appendChild(list);
                    financeReportIncomes.appendChild(total);
                }

                financeReportExpenses.innerHTML = '';
                if (!expenses.length && !recurring.length) {
                    renderFinanceEmpty(financeReportExpenses, 'Nenhum gasto neste mês.');
                } else {
                    const list = document.createElement('div');
                    list.className = 'finance-list';
                    expenses.forEach(item => {
                        const row = document.createElement('div');
                        row.className = 'finance-item';
                        row.innerHTML = `
                            <div>
                                <div class="finance-item-title">${item.description}</div>
                                <div class="finance-item-meta">Dia ${formatShortDate(item.dateKey)}</div>
                            </div>
                            <div class="finance-item-amount">${formatMoney(item.amountCents)}</div>
                        `;
                        list.appendChild(row);
                    });
                    recurring.forEach(bill => {
                        const payment = getRecurringPayment(monthKey, bill.id);
                        const status = payment ? 'Pago' : 'Pendente';
                        const amountCents = payment?.amountCents ?? bill.amountCents;
                        const row = document.createElement('div');
                        row.className = 'finance-item';
                        row.innerHTML = `
                            <div>
                                <div class="finance-item-title">${bill.name}</div>
                                <div class="finance-item-meta">Recorrente • ${status}</div>
                            </div>
                            <div class="finance-item-amount">${formatMoney(amountCents)}</div>
                        `;
                        list.appendChild(row);
                    });
                    const total = document.createElement('div');
                    total.className = 'report-total mt-2';
                    total.textContent = `Total de gastos: ${formatMoney(expenseTotal + recurringTotal)}`;
                    financeReportExpenses.appendChild(list);
                    financeReportExpenses.appendChild(total);
                }

                financeReportCards.innerHTML = '';
                if (!installments.length) {
                    renderFinanceEmpty(financeReportCards, 'Nenhum item de cartão neste mês.');
                } else {
                    const group = {};
                    installments.forEach(item => {
                        if (!group[item.cardId]) {
                            group[item.cardId] = [];
                        }
                        group[item.cardId].push(item);
                    });
                    const totalCardsValue = installments.reduce((sum, item) => sum + item.amountCents, 0);
                    Object.entries(group).forEach(([cardId, items]) => {
                        const card = getCardById(cardId);
                        const cardName = card ? card.name : 'Cartão';
                        const cardTotal = items.reduce((sum, item) => sum + item.amountCents, 0);
                        const payment = getCardPayment(monthKey, cardId);
                        const wrapper = document.createElement('div');
                        wrapper.className = 'report-card';
                        const header = document.createElement('div');
                        header.className = 'report-header';
                        header.textContent = `${cardName} • Total ${formatMoney(cardTotal)}`;
                        wrapper.appendChild(header);
                        if (payment) {
                            const paid = document.createElement('div');
                            paid.className = 'finance-item-meta';
                            paid.textContent = `Fatura paga em ${new Date(payment.paidAt).toLocaleDateString('pt-BR')} • ${formatMoney(payment.amountCents)}`;
                            wrapper.appendChild(paid);
                        } else {
                            const pending = document.createElement('div');
                            pending.className = 'finance-item-meta';
                            pending.textContent = 'Fatura pendente';
                            wrapper.appendChild(pending);
                        }
                        items.forEach(item => {
                            const row = document.createElement('div');
                            row.className = 'finance-row';
                            row.innerHTML = `
                                <div>
                                    <strong>${item.description}</strong>
                                    <div class="finance-item-meta">Parcela ${item.installmentNumber}/${item.installmentCount}</div>
                                </div>
                                <div>${formatMoney(item.amountCents)}</div>
                            `;
                            wrapper.appendChild(row);
                        });
                        financeReportCards.appendChild(wrapper);
                    });
                    const total = document.createElement('div');
                    total.className = 'report-total mt-2';
                    total.textContent = `Total cartões: ${formatMoney(totalCardsValue)}`;
                    financeReportCards.appendChild(total);
                }
            }

            function updateFinanceEntrySections(selected) {
                financeEntrySections.forEach(section => {
                    const isActive = section.dataset.entry === selected;
                    section.classList.toggle('d-none', !isActive);
                });
            }

            function loadShoppingLists() {
                return loadFinanceArray('shopping-lists');
            }

            function saveShoppingLists() {
                saveFinanceArray('shopping-lists', shoppingLists);
            }

            function loadShoppingSuggestions() {
                return loadFinanceArray('shopping-suggestions');
            }

            function saveShoppingSuggestions() {
                saveFinanceArray('shopping-suggestions', shoppingSuggestions);
            }

            function updateShoppingSuggestions(text) {
                const value = text.trim();
                if (!value) {
                    return;
                }
                const exists = shoppingSuggestions.some(item => item.toLowerCase() === value.toLowerCase());
                if (!exists) {
                    shoppingSuggestions.push(value);
                    saveShoppingSuggestions();
                    renderShoppingSuggestions();
                }
            }

            function renderShoppingSuggestions() {
                if (!shoppingSuggestionsEl) {
                    return;
                }
                shoppingSuggestionsEl.innerHTML = '';
                shoppingSuggestions
                    .slice()
                    .sort((a, b) => a.localeCompare(b))
                    .forEach(item => {
                        const option = document.createElement('option');
                        option.value = item;
                        shoppingSuggestionsEl.appendChild(option);
                    });
            }

            function getShoppingExportText(list) {
                const items = list.items.filter(item => !item.done);
                const source = items.length ? items : list.items;
                const lines = source.map(item => `- ${item.text}`);
                return [`${list.name}`, ...lines].join('\n');
            }

            function copyToClipboard(text) {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    return navigator.clipboard.writeText(text);
                }
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                return Promise.resolve();
            }

            function renderShoppingLists() {
                if (!shoppingListsContainer) {
                    return;
                }
                shoppingListsContainer.innerHTML = '';
                if (!shoppingLists.length) {
                    renderFinanceEmpty(shoppingListsContainer, 'Nenhuma lista criada ainda.');
                    return;
                }

                shoppingLists.forEach(list => {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'shopping-list';

                    const header = document.createElement('div');
                    header.className = 'shopping-list-header';
                    const title = document.createElement('div');
                    title.className = 'shopping-list-title';
                    title.textContent = list.name;

                    const headerActions = document.createElement('div');
                    headerActions.className = 'finance-actions';
                    const exportBtn = document.createElement('button');
                    exportBtn.className = 'tool-btn';
                    exportBtn.innerHTML = '<i class="fas fa-copy"></i> Copiar';
                    exportBtn.addEventListener('click', () => {
                        const text = getShoppingExportText(list);
                        copyToClipboard(text).then(() => {
                            alert('Lista copiada para a área de transferência.');
                        });
                    });
                    const editBtn = document.createElement('button');
                    editBtn.className = 'tool-btn';
                    editBtn.innerHTML = '<i class="fas fa-pen"></i>';
                    editBtn.addEventListener('click', () => {
                        const newName = prompt('Novo nome da lista:', list.name);
                        if (!newName) {
                            return;
                        }
                        const trimmed = newName.trim();
                        if (!trimmed) {
                            return;
                        }
                        const exists = shoppingLists.some(item => item.id !== list.id && item.name.toLowerCase() === trimmed.toLowerCase());
                        if (exists) {
                            alert('Já existe uma lista com esse nome.');
                            return;
                        }
                        list.name = trimmed;
                        saveShoppingLists();
                        renderShoppingLists();
                    });
                    const removeBtn = document.createElement('button');
                    removeBtn.className = 'tool-btn';
                    removeBtn.innerHTML = '<i class="fas fa-trash"></i>';
                    removeBtn.addEventListener('click', () => {
                        if (!confirm('Remover esta lista?')) {
                            return;
                        }
                        shoppingLists = shoppingLists.filter(item => item.id !== list.id);
                        saveShoppingLists();
                        renderShoppingLists();
                    });
                    headerActions.appendChild(exportBtn);
                    headerActions.appendChild(editBtn);
                    headerActions.appendChild(removeBtn);
                    header.appendChild(title);
                    header.appendChild(headerActions);

                    const itemsWrap = document.createElement('div');
                    itemsWrap.className = 'shopping-items';
                    if (!list.items.length) {
                        const empty = document.createElement('div');
                        empty.className = 'section-subtitle';
                        empty.textContent = 'Sem itens ainda.';
                        itemsWrap.appendChild(empty);
                    } else {
                        list.items.forEach(item => {
                            const row = document.createElement('div');
                            row.className = 'shopping-item';
                            if (item.done) {
                                row.classList.add('completed');
                            }
                            const left = document.createElement('div');
                            left.className = 'd-flex align-items-center gap-2';
                            const checkbox = document.createElement('input');
                            checkbox.type = 'checkbox';
                            checkbox.checked = item.done;
                            checkbox.addEventListener('change', () => {
                                item.done = checkbox.checked;
                                saveShoppingLists();
                                renderShoppingLists();
                            });
                            const name = document.createElement('div');
                            name.className = 'shopping-item-name';
                            name.textContent = item.text;
                            left.appendChild(checkbox);
                            left.appendChild(name);
                            const removeItem = document.createElement('button');
                            removeItem.className = 'tool-btn';
                            removeItem.innerHTML = '<i class="fas fa-times"></i>';
                            removeItem.addEventListener('click', () => {
                                list.items = list.items.filter(entry => entry.id !== item.id);
                                saveShoppingLists();
                                renderShoppingLists();
                            });
                            row.appendChild(left);
                            row.appendChild(removeItem);
                            itemsWrap.appendChild(row);
                        });
                    }

                    const inputRow = document.createElement('div');
                    inputRow.className = 'shopping-input-row';
                    const input = document.createElement('input');
                    input.className = 'form-control';
                    input.type = 'text';
                    input.placeholder = 'Novo item...';
                    input.setAttribute('list', 'shopping-suggestions');
                    const addBtn = document.createElement('button');
                    addBtn.className = 'tool-btn';
                    addBtn.innerHTML = '<i class="fas fa-plus"></i> Adicionar';
                    const addItem = () => {
                        const text = input.value.trim();
                        if (!text) {
                            return;
                        }
                        list.items.push({
                            id: `item-${Date.now()}`,
                            text,
                            done: false
                        });
                        updateShoppingSuggestions(text);
                        saveShoppingLists();
                        input.value = '';
                        renderShoppingLists();
                    };
                    addBtn.addEventListener('click', addItem);
                    input.addEventListener('keydown', (event) => {
                        if (event.key === 'Enter') {
                            event.preventDefault();
                            addItem();
                        }
                    });
                    inputRow.appendChild(input);
                    inputRow.appendChild(addBtn);

                    wrapper.appendChild(header);
                    wrapper.appendChild(itemsWrap);
                    wrapper.appendChild(inputRow);
                    shoppingListsContainer.appendChild(wrapper);
                });
            }

            function renderFinanceSpentForecast() {
                financeSpentForecast.innerHTML = '';
                const wrap = document.createElement('div');
                wrap.className = 'finance-grid';
                for (let i = 0; i < 7; i++) {
                    const monthDate = addMonths(financeMonthDate, i);
                    const monthKey = formatMonthKey(monthDate);
                    const row = document.createElement('div');
                    row.className = 'finance-row';
                    const label = document.createElement('div');
                    label.innerHTML = `<strong>${formatMonthYear(monthDate)}</strong>`;
                    const value = document.createElement('div');
                    value.textContent = formatMoney(getMonthProjectedTotal(monthKey));
                    row.appendChild(label);
                    row.appendChild(value);
                    wrap.appendChild(row);
                }
                financeSpentForecast.appendChild(wrap);
            }

            function renderFinanceSavingsList() {
                financeSavingsList.innerHTML = '';
                const wrap = document.createElement('div');
                wrap.className = 'finance-grid';
                for (let i = 0; i < 7; i++) {
                    const monthDate = addMonths(financeMonthDate, i);
                    const monthKey = formatMonthKey(monthDate);
                    const row = document.createElement('div');
                    row.className = 'finance-row';
                    const label = document.createElement('div');
                    label.innerHTML = `<strong>${formatMonthYear(monthDate)}</strong>`;
                    const input = document.createElement('input');
                    input.className = 'form-control';
                    input.type = 'number';
                    input.step = '0.01';
                    input.min = '0';
                    input.value = ((financeSavings[monthKey] || 0) / 100).toFixed(2);
                    input.addEventListener('change', () => {
                        financeSavings[monthKey] = parseMoney(input.value);
                        saveFinanceObject('finance-savings', financeSavings);
                    });
                    const right = document.createElement('div');
                    right.appendChild(input);
                    row.appendChild(label);
                    row.appendChild(right);
                    wrap.appendChild(row);
                }
                financeSavingsList.appendChild(wrap);
            }

            function renderFinanceCardForecast() {
                financeCardForecast.innerHTML = '';
                if (!financeCards.length) {
                    renderFinanceEmpty(financeCardForecast, 'Cadastre cartões para visualizar as faturas.');
                    return;
                }
                const wrap = document.createElement('div');
                wrap.className = 'finance-grid';
                for (let i = 0; i < 7; i++) {
                    const monthDate = addMonths(financeMonthDate, i);
                    const monthKey = formatMonthKey(monthDate);
                    const installments = getInstallmentsForMonth(monthKey);
                    const totalsByCard = {};
                    installments.forEach(item => {
                        totalsByCard[item.cardId] = (totalsByCard[item.cardId] || 0) + item.amountCents;
                    });
                    const totalMonth = Object.values(totalsByCard).reduce((sum, value) => sum + value, 0);
                    const row = document.createElement('div');
                    row.className = 'finance-row';
                    const label = document.createElement('div');
                    const cardsText = financeCards.map(card => {
                        const value = totalsByCard[card.id] || 0;
                        return `${card.name}: ${formatMoney(value)}`;
                    }).join(' • ');
                    label.innerHTML = `<strong>${formatMonthYear(monthDate)}</strong><div class="finance-item-meta">${cardsText || 'Sem fatura prevista.'}</div>`;
                    const value = document.createElement('div');
                    value.textContent = formatMoney(totalMonth);
                    row.appendChild(label);
                    row.appendChild(value);
                    wrap.appendChild(row);
                }
                financeCardForecast.appendChild(wrap);
            }

            function renderFinanceReceiptsList() {
                const monthKey = formatMonthKey(financeMonthDate);
                const payments = financeRecurringPayments[monthKey] || {};
                const paidBills = Object.entries(payments).map(([billId, payment]) => {
                    const bill = financeRecurring.find(item => item.id === billId);
                    if (!bill) {
                        return null;
                    }
                    if (!isRecurringActiveForMonth(bill, monthKey)) {
                        return null;
                    }
                    return { bill, payment };
                }).filter(Boolean);
                if (!paidBills.length) {
                    renderFinanceEmpty(financeReceiptsList, 'Nenhuma conta paga neste mês.');
                    return;
                }
                financeReceiptsList.innerHTML = '';
                financeReceiptsList.className = 'finance-list';
                paidBills.forEach(({ bill, payment }) => {
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${bill.name}</div>
                        <div class="finance-item-meta">Pago em ${new Date(payment.paidAt).toLocaleDateString('pt-BR')}</div>
                    `;
                    const actions = document.createElement('div');
                    actions.className = 'finance-actions';
                    if (payment.receipt) {
                        const view = document.createElement('button');
                        view.className = 'tool-btn';
                        view.innerHTML = '<i class="fas fa-eye"></i> Ver comprovante';
                        view.addEventListener('click', () => openFinanceReceipt(payment.receipt));
                        actions.appendChild(view);
                    } else {
                        const tag = document.createElement('span');
                        tag.className = 'finance-tag';
                        tag.textContent = 'Sem comprovante';
                        actions.appendChild(tag);
                    }
                    item.appendChild(info);
                    item.appendChild(actions);
                    financeReceiptsList.appendChild(item);
                });
            }

            function openFinancePaymentModal(context) {
                if (context.type === 'card') {
                    financePaymentContext = {
                        type: 'card',
                        monthKey: context.monthKey,
                        cardId: context.cardId,
                        amountCents: context.amountCents || 0
                    };
                    const dueText = context.dueDay ? ` • Vence dia ${String(context.dueDay).padStart(2, '0')}` : '';
                    financePaymentInfo.textContent = `Fatura ${context.label} • ${formatMoney(context.amountCents)}${dueText}`;
                    financePaymentAmount.value = ((context.amountCents || 0) / 100).toFixed(2);
                } else {
                    financePaymentContext = { type: 'recurring', billId: context.id, monthKey: context.monthKey };
                    financePaymentInfo.textContent = `${context.name} • ${formatMoney(context.amountCents)} • Vence dia ${String(context.dueDay).padStart(2, '0')}`;
                    financePaymentAmount.value = ((context.amountCents || 0) / 100).toFixed(2);
                }
                financePaymentFile.value = '';
                financePaymentModal.show();
            }

            function openFinanceReceipt(receipt) {
                financeReceiptBody.innerHTML = '';
                const container = document.createElement('div');
                container.className = 'finance-receipt-preview';
                if (receipt.type && receipt.type.includes('pdf')) {
                    const frame = document.createElement('iframe');
                    frame.src = receipt.dataUrl;
                    frame.style.minHeight = '420px';
                    container.appendChild(frame);
                } else {
                    const img = document.createElement('img');
                    img.src = receipt.dataUrl;
                    img.alt = receipt.name || 'Comprovante';
                    container.appendChild(img);
                }
                if (receipt.name) {
                    const name = document.createElement('div');
                    name.className = 'section-subtitle mt-2';
                    name.textContent = receipt.name;
                    financeReceiptBody.appendChild(name);
                }
                financeReceiptBody.appendChild(container);
                financeReceiptModal.show();
            }

            function openFinanceRecurringEdit(bill) {
                financeRecurringEditId = bill.id;
                financeRecurringEditName.value = bill.name || '';
                financeRecurringEditAmount.value = ((bill.amountCents || 0) / 100).toFixed(2);
                financeRecurringEditDay.value = bill.dueDay || '';
                financeRecurringEditStart.value = bill.startMonth ? `${bill.startMonth}-01` : '';
                financeRecurringEditEnd.value = bill.endMonth ? `${bill.endMonth}-01` : '';
                financeRecurringEditTotal.value = bill.totalMonths ? String(bill.totalMonths) : '';
                financeRecurringEditModal.show();
            }

            function renderFinance() {
                financeMonthTitle.textContent = formatMonthYear(financeMonthDate);
                const defaultDate = formatDateKey(financeMonthDate.getFullYear(), financeMonthDate.getMonth() + 1, 1);
                if (financeIncomeDate) {
                    financeIncomeDate.value = defaultDate;
                }
                if (financeExpenseDate) {
                    financeExpenseDate.value = defaultDate;
                }
                if (financeInstallDate) {
                    financeInstallDate.value = defaultDate;
                }
                if (financeRecurringStart && !financeRecurringStart.value) {
                    financeRecurringStart.value = defaultDate;
                }
                renderFinanceCardsSelect();
                renderFinanceCardsList();
                renderFinanceRecurringList();
                renderFinanceIncomes();
                renderFinanceExpenses();
                renderFinanceInstallments();
                renderFinanceRecurringMonthList();
                renderFinanceCardBills();
                renderFinanceMonthTotal();
                renderFinanceInOutSummary();
                renderFinanceNextMonthPreview();
                renderFinanceSpentForecast();
                renderFinanceSavingsList();
                renderFinanceCardForecast();
                renderFinanceReceiptsList();
                renderFinanceFinancingList();
                renderFinanceReport();
            }

            function isRecurringActiveForMonth(bill, monthKey) {
                const start = bill.startMonth || '';
                const end = bill.endMonth || '';
                if (start && compareMonthKeys(monthKey, start) < 0) {
                    return false;
                }
                if (end && compareMonthKeys(monthKey, end) > 0) {
                    return false;
                }
                return true;
            }

            function resolveRecurringEndMonth(startMonth, endDate, totalMonths) {
                if (endDate) {
                    return normalizeMonthKey(endDate);
                }
                if (!totalMonths || totalMonths <= 0) {
                    return '';
                }
                const startDate = parseMonthKey(startMonth);
                const endMonthDate = addMonths(startDate, totalMonths - 1);
                return formatMonthKey(endMonthDate);
            }

            function getRemainingMonths(bill) {
                const startMonth = bill.startMonth;
                const endMonth = bill.endMonth;
                if (!startMonth || !endMonth) {
                    return null;
                }
                const startDate = parseMonthKey(startMonth);
                const endDate = parseMonthKey(endMonth);
                const nowMonth = formatMonthKey(financeMonthDate);
                const currentDate = parseMonthKey(nowMonth);
                if (compareMonthKeys(nowMonth, endMonth) > 0) {
                    return 0;
                }
                const total = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth()) + 1;
                const elapsed = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + (currentDate.getMonth() - startDate.getMonth());
                return Math.max(total - elapsed, 0);
            }

            function renderFinanceFinancingList() {
                if (!financeFinancingList) {
                    return;
                }
                const monthKey = formatMonthKey(financeMonthDate);
                const financing = financeRecurring.filter(bill => {
                    if (!(bill.endMonth || bill.totalMonths)) {
                        return false;
                    }
                    if (bill.endMonth && compareMonthKeys(monthKey, bill.endMonth) > 0) {
                        return false;
                    }
                    return true;
                });
                if (!financing.length) {
                    renderFinanceEmpty(financeFinancingList, 'Nenhum financiamento em andamento.');
                    return;
                }
                financeFinancingList.innerHTML = '';
                financeFinancingList.className = 'finance-list';
                financing.forEach(bill => {
                    const endLabel = bill.endMonth ? formatMonthYear(parseMonthKey(bill.endMonth)) : 'Sem término';
                    const remaining = getRemainingMonths(bill);
                    const remainingLabel = remaining === null ? 'Sem controle de prazo' : `${remaining} meses restantes`;
                    const item = document.createElement('div');
                    item.className = 'finance-item';
                    const info = document.createElement('div');
                    info.innerHTML = `
                        <div class="finance-item-title">${bill.name}</div>
                        <div class="finance-item-meta">Termina em ${endLabel} • ${remainingLabel}</div>
                    `;
                    const amount = document.createElement('div');
                    amount.className = 'finance-item-amount';
                    amount.textContent = formatMoney(bill.amountCents);
                    item.appendChild(info);
                    item.appendChild(amount);
                    financeFinancingList.appendChild(item);
                });
            }

            function formatClock(date) {
                return date.toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                });
            }

            async function syncClock() {
                try {
                    const response = await fetch('https://timeapi.io/api/Time/current/zone?timeZone=America/Sao_Paulo');
                    const data = await response.json();
                    if (data.dateTime) {
                        const serverTime = new Date(data.dateTime).getTime();
                        clockOffsetMs = serverTime - Date.now();
                    }
                } catch (error) {
                    clockOffsetMs = 0;
                }
            }

            function startClock() {
                if (!dailyClock) {
                    return;
                }
                const update = () => {
                    const now = new Date(Date.now() + clockOffsetMs);
                    dailyClock.textContent = formatClock(now);
                };
                update();
                setInterval(update, 1000);
            }

            function getMonthKey(date) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                return `${year}-${month}`;
            }

            function getYearKey(date) {
                return String(date.getFullYear());
            }

            function loadMonthlyNote() {
                const key = `monthly-note-${getMonthKey(currentMonthDate)}`;
                return localStorage.getItem(key) || '';
            }

            function saveMonthlyNote(value) {
                const key = `monthly-note-${getMonthKey(currentMonthDate)}`;
                localStorage.setItem(key, value);
                showSavedFeedback();
                updateLastSaved();
            }

            function loadMonthlyChecklist() {
                const key = `monthly-checklist-${getMonthKey(currentMonthDate)}`;
                return loadChecklist(key);
            }

            function saveMonthlyChecklist(items) {
                const key = `monthly-checklist-${getMonthKey(currentMonthDate)}`;
                localStorage.setItem(key, JSON.stringify(items));
                showSavedFeedback();
                updateLastSaved();
            }

            function updateMonthlyInputs() {
                const monthlyNote = document.getElementById('txt-monthly');
                if (monthlyNote) {
                    monthlyNote.value = loadMonthlyNote();
                }
                monthlyChecklist.length = 0;
                const items = loadMonthlyChecklist();
                items.forEach(item => monthlyChecklist.push(item));
                renderChecklist('monthly-checklist', monthlyChecklist, 'all');
                renderMonthlySummary();
            }

            function loadYearlyNote() {
                const key = `yearly-note-${getYearKey(currentYearDate)}`;
                return localStorage.getItem(key) || '';
            }

            function saveYearlyNote(value) {
                const key = `yearly-note-${getYearKey(currentYearDate)}`;
                localStorage.setItem(key, value);
                showSavedFeedback();
                updateLastSaved();
            }

            function migrateYearlyChecklistIfNeeded(yearKey) {
                const migrateFlag = `yearly-checklist-migrated-${yearKey}`;
                if (localStorage.getItem(migrateFlag)) {
                    return;
                }
                const legacyKey = `yearly-checklist-${yearKey}`;
                const legacyItems = loadChecklist(legacyKey);
                if (legacyItems.length) {
                    legacyItems.forEach(item => {
                        tasks.push({
                            id: generateId(),
                            text: item.text || '',
                            dateKey: `${yearKey}-01-01`,
                            category: 'yearly',
                            done: Boolean(item.done),
                            desc: '',
                            images: [],
                            startTime: '',
                            endTime: ''
                        });
                    });
                    localStorage.removeItem(legacyKey);
                    saveTasks();
                }
                const oldKey = 'yearly-checklist';
                if (localStorage.getItem(oldKey)) {
                    const oldItems = loadChecklist(oldKey);
                    if (oldItems.length) {
                        oldItems.forEach(item => {
                            tasks.push({
                                id: generateId(),
                                text: item.text || '',
                                dateKey: `${yearKey}-01-01`,
                                category: 'yearly',
                                done: Boolean(item.done),
                                desc: '',
                                images: [],
                                startTime: '',
                                endTime: ''
                            });
                        });
                        localStorage.removeItem(oldKey);
                        saveTasks();
                    }
                }
                localStorage.setItem(migrateFlag, 'true');
            }

            function updateYearlyInputs() {
                if (yearTitle) {
                    yearTitle.textContent = getYearKey(currentYearDate);
                }
                const yearlyNote = document.getElementById('txt-yearly');
                if (yearlyNote) {
                    yearlyNote.value = loadYearlyNote();
                }
                migrateYearlyChecklistIfNeeded(getYearKey(currentYearDate));
                const yearKey = getYearKey(currentYearDate);
                const yearTasks = tasks.filter(task => {
                    const parsed = parseDateKey(task.dateKey);
                    return parsed && parsed.year === Number(yearKey) && task.category === 'yearly';
                });
                renderTaskList('yearly-task-list', yearTasks, { showDate: true });
            }

            function collectYearlyStorage() {
                const notes = {};
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (!key) {
                        continue;
                    }
                    if (key.startsWith('yearly-note-')) {
                        const yearKey = key.replace('yearly-note-', '');
                        notes[yearKey] = localStorage.getItem(key) || '';
                    }
                }
                return { notes };
            }

            function collectMonthlyStorage() {
                const notes = {};
                const checklists = {};
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (!key) {
                        continue;
                    }
                    if (key.startsWith('monthly-note-')) {
                        const monthKey = key.replace('monthly-note-', '');
                        notes[monthKey] = localStorage.getItem(key) || '';
                    }
                    if (key.startsWith('monthly-checklist-')) {
                        const monthKey = key.replace('monthly-checklist-', '');
                        checklists[monthKey] = loadChecklist(key) || [];
                    }
                }
                return { notes, checklists };
            }

            function openCreateTaskModal(options) {
                const { dateKey, category, presetText, lockCategory, sourceInput, taskId } = options;
                createTaskContext = { sourceInput, lockCategory };
                createEditTaskId = taskId || null;
                if (createEditTaskId) {
                    const task = findTaskById(createEditTaskId);
                    if (task) {
                        createTaskText.value = task.text || '';
                        createTaskDate.value = dateKeyToInputValue(task.dateKey);
                        createTaskStart.value = task.startTime || '';
                        createTaskEnd.value = task.endTime || '';
                        createTaskCategory.value = task.category || 'calendar';
                    }
                    createTaskModalTitle.textContent = 'Editar tarefa';
                    createTaskSave.innerHTML = '<i class="fas fa-save"></i> Salvar';
                    createTaskCategory.disabled = false;
                } else {
                    createTaskText.value = presetText || '';
                    createTaskDate.value = dateKey ? dateKeyToInputValue(dateKey) : '';
                    createTaskStart.value = '';
                    createTaskEnd.value = '';
                    createTaskCategory.value = category || 'calendar';
                    createTaskCategory.disabled = Boolean(lockCategory);
                    createTaskModalTitle.textContent = 'Nova tarefa';
                    createTaskSave.innerHTML = '<i class="fas fa-plus"></i> Criar';
                }
                createTaskModal.show();
                createTaskText.focus();
            }

            function createTaskFromModal() {
                const text = createTaskText.value.trim();
                if (!text) {
                    return;
                }
                const dateValue = inputValueToDateKey(createTaskDate.value);
                if (!dateValue) {
                    return;
                }
                const category = createTaskCategory.value;
                const startTime = normalizeTimeValue(createTaskStart.value);
                const endTime = normalizeTimeValue(createTaskEnd.value);
                if (createEditTaskId) {
                    const task = findTaskById(createEditTaskId);
                    if (task) {
                        task.text = text;
                        task.dateKey = dateValue;
                        task.category = category;
                        task.startTime = startTime;
                        task.endTime = endTime;
                    }
                } else {
                    tasks.push({
                        id: generateId(),
                        text,
                        dateKey: dateValue,
                        category,
                        done: false,
                        desc: '',
                        images: [],
                        startTime,
                        endTime
                    });
                }
                saveTasks();
                refreshAllViews();
                if (createTaskContext?.sourceInput) {
                    createTaskContext.sourceInput.value = '';
                }
                createTaskModal.hide();
            }

            function renderTaskRows(container, list, options = {}) {
                const sortedList = options.sorted ? list : [...list].sort(sortTasks);
                sortedList.forEach(task => {
                    const row = document.createElement('div');
                    row.className = 'task-item';

                    if (task.done) {
                        row.classList.add('completed');
                    }
                    if (isOverdueTask(task)) {
                        row.classList.add('overdue');
                    }

                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = task.done;
                    checkbox.addEventListener('change', () => {
                        task.done = checkbox.checked;
                        saveTasks();
                        refreshAllViews();
                    });

                    const content = document.createElement('div');
                    content.className = 'flex-grow-1';

                    const text = document.createElement('div');
                    text.className = 'task-text';
                    text.textContent = task.text;
                    text.addEventListener('click', () => openTaskModal(task.id));

                    content.appendChild(text);

                    if (options.showDate || options.showCategory) {
                        const meta = document.createElement('div');
                        meta.className = 'task-meta';
                        const parts = [];
                        const timeLabel = formatTimeRange(task);
                        if (timeLabel) {
                            parts.push(timeLabel);
                        }
                        if (options.showDate) {
                            parts.push(`Dia ${formatShortDate(task.dateKey)}`);
                        }
                        if (options.showCategory) {
                            parts.push(formatCategoryLabel(task.category));
                        }
                        if (parts.length) {
                            meta.textContent = parts.join(' • ');
                            content.appendChild(meta);
                        }
                    } else {
                        const timeLabel = formatTimeRange(task);
                        if (timeLabel) {
                            const meta = document.createElement('div');
                            meta.className = 'task-meta';
                            meta.textContent = timeLabel;
                            content.appendChild(meta);
                        }
                    }

                    const actions = document.createElement('div');
                    actions.className = 'task-actions';
                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'tool-btn';
                    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
                    deleteBtn.addEventListener('click', () => {
                        const index = tasks.findIndex(item => item.id === task.id);
                        if (index >= 0) {
                            tasks.splice(index, 1);
                            saveTasks();
                            refreshAllViews();
                        }
                    });
                    actions.appendChild(deleteBtn);

                    row.appendChild(checkbox);
                    row.appendChild(content);
                    row.appendChild(actions);
                    container.appendChild(row);
                });
            }

            function renderTaskList(containerId, list, options = {}) {
                const container = document.getElementById(containerId);
                container.innerHTML = '';
                const emptyText = options.emptyText || 'Sem tarefas.';

                if (!list.length) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = emptyText;
                    container.appendChild(empty);
                    return;
                }

                renderTaskRows(container, list, options);
            }

            function renderDailyLists() {
                renderTaskList('daily-top3-list', getTasksByDateAndCategory(currentDayKey, 'top3'));
                renderTaskList('daily-quick-list', getTasksByDateAndCategory(currentDayKey, 'quick'));
                renderTaskList('daily-blocks-list', getTasksByDateAndCategory(currentDayKey, 'blocks'));
            }

            function renderDailyAgenda() {
                const container = document.getElementById('daily-agenda');
                container.innerHTML = '';
                const list = getTasksByDateAndCategories(currentDayKey, ['calendar', 'weekly']);
                if (!list.length) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = 'Sem itens agendados.';
                    container.appendChild(empty);
                    return;
                }

                const sortedList = [...list].sort(sortTasks);
                const groups = new Map();
                const noTime = [];

                sortedList.forEach(task => {
                    const minutes = timeToMinutes(task.startTime) ?? timeToMinutes(task.endTime);
                    if (minutes === null) {
                        noTime.push(task);
                        return;
                    }
                    const hour = Math.floor(minutes / 60);
                    if (!groups.has(hour)) {
                        groups.set(hour, []);
                    }
                    groups.get(hour).push(task);
                });

                Array.from(groups.keys()).sort((a, b) => a - b).forEach(hour => {
                    const group = document.createElement('div');
                    group.className = 'agenda-group';

                    const title = document.createElement('div');
                    title.className = 'agenda-group-title';
                    title.textContent = `${String(hour).padStart(2, '0')}:00`;
                    group.appendChild(title);

                    const listWrap = document.createElement('div');
                    listWrap.className = 'agenda-group-list';
                    renderTaskRows(listWrap, groups.get(hour), { sorted: true });
                    group.appendChild(listWrap);

                    container.appendChild(group);
                });

                if (noTime.length) {
                    const group = document.createElement('div');
                    group.className = 'agenda-group';

                    const title = document.createElement('div');
                    title.className = 'agenda-group-title';
                    title.textContent = 'Sem horário';
                    group.appendChild(title);

                    const listWrap = document.createElement('div');
                    listWrap.className = 'agenda-group-list';
                    renderTaskRows(listWrap, noTime, { sorted: true });
                    group.appendChild(listWrap);

                    container.appendChild(group);
                }
            }

            function renderOverdueTasks() {
                const overdue = tasks.filter(task => task.dateKey < currentDayKey && !task.done);
                renderTaskList('daily-overdue', overdue, {
                    showDate: true,
                    showCategory: true,
                    emptyText: 'Nenhuma pendência.'
                });
            }


            function renderTaskModalPreview(images) {
                taskModalPreview.innerHTML = '';
                if (!images.length) {
                    return;
                }
                images.forEach((image, index) => {
                    const figure = document.createElement('figure');
                    const img = document.createElement('img');
                    img.src = image.dataUrl;
                    img.alt = image.name;
                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
                    removeBtn.addEventListener('click', () => {
                        images.splice(index, 1);
                        renderTaskModalPreview(images);
                    });
                    figure.appendChild(img);
                    figure.appendChild(removeBtn);
                    taskModalPreview.appendChild(figure);
                });
            }

            function openTaskModal(taskId) {
                const task = findTaskById(taskId);
                if (!task) {
                    return;
                }
                currentTaskRef = { taskId };
                modalDraft = {
                    title: task.text || '',
                    desc: task.desc || '',
                    images: (task.images || []).map(image => ({ ...image })),
                    startTime: task.startTime || '',
                    endTime: task.endTime || ''
                };
                taskModalTitle.value = modalDraft.title;
                taskModalDesc.value = modalDraft.desc;
                taskModalDate.textContent = `Dia ${formatShortDate(task.dateKey)}`;
                taskModalStart.value = modalDraft.startTime;
                taskModalEnd.value = modalDraft.endTime;
                taskModalImages.value = '';
                renderTaskModalPreview(modalDraft.images);
                taskModal.show();
            }

            function getCurrentTask() {
                if (!currentTaskRef) {
                    return null;
                }
                return findTaskById(currentTaskRef.taskId);
            }

            function readFileAsDataUrl(file) {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = () => reject(reader.error);
                    reader.readAsDataURL(file);
                });
            }

            function getStartOfWeek(date) {
                const start = new Date(date);
                const offset = (start.getDay() + 6) % 7;
                start.setHours(0, 0, 0, 0);
                start.setDate(start.getDate() - offset);
                return start;
            }

            const weeklyDays = [
                { key: 'mon', label: 'Segunda' },
                { key: 'tue', label: 'Terça' },
                { key: 'wed', label: 'Quarta' },
                { key: 'thu', label: 'Quinta' },
                { key: 'fri', label: 'Sexta' },
                { key: 'sat', label: 'Sábado' },
                { key: 'sun', label: 'Domingo' }
            ];

            function updateWeeklyView() {
                const start = new Date(currentWeekStart);
                const startKey = formatDateKey(start.getFullYear(), start.getMonth() + 1, start.getDate());
                const end = new Date(start);
                end.setDate(start.getDate() + 6);
                const endKey = formatDateKey(end.getFullYear(), end.getMonth() + 1, end.getDate());

                weeklyRange.textContent = `Semana de ${formatShortDate(startKey)} a ${formatShortDate(endKey)}`;

                weeklyDays.forEach((day, index) => {
                    const date = new Date(start);
                    date.setDate(start.getDate() + index);
                    const dateKey = formatDateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
                    const dateLabel = document.getElementById(`weekly-${day.key}-date`);
                    if (dateLabel) {
                        dateLabel.textContent = formatShortDate(dateKey);
                    }
                    const input = document.getElementById(`weekly-${day.key}-input`);
                    const addBtn = document.getElementById(`weekly-${day.key}-add`);
                    if (input) {
                        input.dataset.date = dateKey;
                    }
                    if (addBtn) {
                        addBtn.dataset.date = dateKey;
                    }
                    const weekTasks = tasks.filter(task => task.dateKey === dateKey && (task.category === 'weekly' || task.category === 'calendar'));
                    renderTaskList(`weekly-${day.key}-list`, weekTasks, { showCategory: true });
                });
            }

            function refreshAllViews() {
                renderDailyLists();
                renderDailyAgenda();
                renderOverdueTasks();
                updateWeeklyView();
                renderCalendar(calendarDate, tasks);
                renderNextWeekSummary();
                renderRecurring();
                renderMonthlySummary();
                updateYearlyInputs();
            }

            function updateDailyView() {
                currentDayKey = formatDateKey(
                    currentDayDate.getFullYear(),
                    currentDayDate.getMonth() + 1,
                    currentDayDate.getDate()
                );
                todayDate.textContent = formatDate(currentDayDate);
                refreshAllViews();
            }

            function renderNextWeekSummary() {
                const container = document.getElementById('weekly-next-summary');
                container.innerHTML = '';
                const nextWeekStart = new Date(currentWeekStart);
                nextWeekStart.setDate(nextWeekStart.getDate() + 7);
                const nextWeekTasks = [];

                for (let i = 0; i < 7; i++) {
                    const date = new Date(nextWeekStart);
                    date.setDate(nextWeekStart.getDate() + i);
                    const dateKey = formatDateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
                    const items = tasks.filter(task => task.dateKey === dateKey && (task.category === 'weekly' || task.category === 'calendar'));
                    nextWeekTasks.push({ dateKey, items });
                }

                const total = nextWeekTasks.reduce((sum, day) => sum + day.items.length, 0);
                if (total === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'section-subtitle';
                    empty.textContent = 'Nenhuma tarefa na próxima semana.';
                    container.appendChild(empty);
                    return;
                }

                nextWeekTasks.forEach(day => {
                    if (!day.items.length) {
                        return;
                    }
                    const block = document.createElement('div');
                    block.className = 'mb-2';
                    const title = document.createElement('div');
                    title.className = 'task-meta';
                    title.textContent = `Dia ${formatShortDate(day.dateKey)} • ${day.items.length} tarefa(s)`;
                    block.appendChild(title);

                    day.items.slice(0, 3).forEach(task => {
                        const line = document.createElement('div');
                        line.className = 'section-subtitle';
                        const timeLabel = formatTimeRange(task);
                        line.textContent = timeLabel
                            ? `${timeLabel} ${formatCalendarLabel(task.category)}: ${task.text}`
                            : `${formatCalendarLabel(task.category)}: ${task.text}`;
                        block.appendChild(line);
                    });

                    if (day.items.length > 3) {
                        const more = document.createElement('div');
                        more.className = 'section-subtitle';
                        more.textContent = `+${day.items.length - 3} outras`;
                        block.appendChild(more);
                    }
                    container.appendChild(block);
                });
            }

            function editCalendarEvents(dateKey) {
                openCreateTaskModal({
                    dateKey,
                    category: 'calendar',
                    presetText: '',
                    lockCategory: true,
                    sourceInput: null
                });
            }

            function getCalendarItems(dateKey, items) {
                return items
                    .filter(task => task.dateKey === dateKey && (task.category === 'weekly' || task.category === 'calendar'))
                    .sort(sortTasks)
                    .map(task => {
                        const timeLabel = formatTimeRange(task);
                        const prefix = formatCalendarLabel(task.category);
                        const label = timeLabel ? `${timeLabel} ${prefix}: ${task.text}` : `${prefix}: ${task.text}`;
                        return {
                            text: label,
                            overdue: isOverdueTask(task),
                            done: task.done
                        };
                    });
            }

            function renderCalendar(date, items) {
                const year = date.getFullYear();
                const month = date.getMonth();
                const firstDay = new Date(year, month, 1);
                const lastDay = new Date(year, month + 1, 0);
                const startWeekDay = (firstDay.getDay() + 6) % 7;
                const totalCells = Math.ceil((startWeekDay + lastDay.getDate()) / 7) * 7;
                const today = new Date();

                calendarGrid.innerHTML = '';

                const weekLabels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
                weekLabels.forEach(label => {
                    const cell = document.createElement('div');
                    cell.className = 'calendar-cell muted';
                    cell.textContent = label;
                    calendarGrid.appendChild(cell);
                });

                for (let i = 0; i < totalCells; i++) {
                    const cell = document.createElement('div');
                    cell.className = 'calendar-cell';
                    const dayNumber = i - startWeekDay + 1;
                    if (dayNumber < 1 || dayNumber > lastDay.getDate()) {
                        cell.classList.add('muted');
                        cell.textContent = '';
                    } else {
                        const dateKey = formatDateKey(year, month + 1, dayNumber);
                        cell.classList.add('calendar-day');
                        const number = document.createElement('div');
                        number.className = 'date-number';
                        number.textContent = dayNumber;
                        cell.appendChild(number);

                        const entries = getCalendarItems(dateKey, items);
                        const eventsWrap = document.createElement('div');
                        eventsWrap.className = 'calendar-events';
                        const tooltipLines = entries.map(item => item.text);
                        if (tooltipLines.length) {
                            const tooltip = document.createElement('div');
                            tooltip.className = 'calendar-tooltip';
                            tooltip.textContent = tooltipLines.join('\n');
                            cell.appendChild(tooltip);
                        }

                        entries.slice(0, 2).forEach(item => {
                            const line = document.createElement('div');
                            line.textContent = item.text;
                            if (item.overdue) {
                                line.classList.add('overdue');
                            }
                            if (item.done) {
                                line.classList.add('done');
                            }
                            eventsWrap.appendChild(line);
                        });
                        if (entries.length > 2) {
                            const more = document.createElement('div');
                            more.className = 'calendar-more';
                            more.textContent = `+${entries.length - 2}`;
                            eventsWrap.appendChild(more);
                        }
                        cell.appendChild(eventsWrap);
                        cell.addEventListener('click', () => editCalendarEvents(dateKey));
                        if (dayNumber === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                            cell.classList.add('today');
                        }
                    }
                    calendarGrid.appendChild(cell);
                }
            }

            function addChecklistItem(containerId, items, inputId) {
                const input = document.getElementById(inputId);
                const text = input.value.trim();
                if (!text) {
                    return;
                }
                items.push({ text, done: false });
                input.value = '';
                if (containerId === 'monthly-checklist') {
                    saveMonthlyChecklist(items);
                } else {
                    saveChecklist(containerId, items);
                }
                renderChecklist(containerId, items, currentFilters[containerId]);
            }

            const currentFilters = {
                'monthly-checklist': 'all'
            };

            const monthlyChecklist = [];

            document.getElementById('add-monthly').addEventListener('click', () => {
                addChecklistItem('monthly-checklist', monthlyChecklist, 'new-monthly-item');
                renderMonthlySummary();
            });

            document.getElementById('yearly-add').addEventListener('click', () => {
                openCreateTaskModal({
                    dateKey: `${getYearKey(currentYearDate)}-01-01`,
                    category: 'yearly',
                    presetText: '',
                    lockCategory: true,
                    sourceInput: null
                });
            });


            document.getElementById('daily-top3-add').addEventListener('click', () => {
                openCreateTaskModal({
                    dateKey: currentDayKey,
                    category: 'top3',
                    presetText: '',
                    lockCategory: true,
                    sourceInput: null
                });
            });

            document.getElementById('daily-quick-add').addEventListener('click', () => {
                openCreateTaskModal({
                    dateKey: currentDayKey,
                    category: 'quick',
                    presetText: '',
                    lockCategory: true,
                    sourceInput: null
                });
            });

            document.getElementById('daily-blocks-add').addEventListener('click', () => {
                openCreateTaskModal({
                    dateKey: currentDayKey,
                    category: 'blocks',
                    presetText: '',
                    lockCategory: true,
                    sourceInput: null
                });
            });

            document.getElementById('daily-recurring-add').addEventListener('click', () => {
                addRecurringItem();
            });

            document.getElementById('daily-recurring-input').addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    addRecurringItem();
                }
            });

            recurringManage.addEventListener('click', () => {
                openRecurringManager();
            });

            recurringAll.addEventListener('click', () => {
                document.querySelectorAll('#recurring-weekdays input').forEach(inputEl => {
                    inputEl.checked = true;
                });
            });

            recurringWeekdaysBtn.addEventListener('click', () => {
                document.querySelectorAll('#recurring-weekdays input').forEach(inputEl => {
                    const value = Number(inputEl.value);
                    inputEl.checked = value >= 1 && value <= 5;
                });
            });

            weeklyDays.forEach(day => {
                const addBtn = document.getElementById(`weekly-${day.key}-add`);
                if (addBtn) {
                    addBtn.addEventListener('click', () => {
                        openCreateTaskModal({
                            dateKey: addBtn.dataset.date,
                            category: 'weekly',
                            presetText: '',
                            lockCategory: true,
                            sourceInput: null
                        });
                    });
                }
            });

            taskModalImages.addEventListener('change', async (event) => {
                if (!modalDraft) {
                    return;
                }
                const files = Array.from(event.target.files || []);
                if (!files.length) {
                    return;
                }
                const dataUrls = await Promise.all(files.map(file => readFileAsDataUrl(file)));
                dataUrls.forEach((dataUrl, index) => {
                    modalDraft.images.push({ name: files[index].name, dataUrl });
                });
                renderTaskModalPreview(modalDraft.images);
                taskModalImages.value = '';
            });

            taskModalSave.addEventListener('click', () => {
                const task = getCurrentTask();
                if (!task || !modalDraft) {
                    return;
                }
                const nextTitle = taskModalTitle.value.trim();
                if (nextTitle) {
                    task.text = nextTitle;
                }
                task.desc = taskModalDesc.value.trim();
                task.images = modalDraft.images;
                task.startTime = normalizeTimeValue(taskModalStart.value);
                task.endTime = normalizeTimeValue(taskModalEnd.value);
                saveTasks();
                refreshAllViews();
                taskModal.hide();
            });

            taskModalEdit.addEventListener('click', () => {
                const task = getCurrentTask();
                if (!task) {
                    return;
                }
                taskModal.hide();
                openCreateTaskModal({ taskId: task.id });
            });

            createTaskSave.addEventListener('click', () => {
                createTaskFromModal();
            });

            createTaskModalEl.addEventListener('hidden.bs.modal', () => {
                createTaskContext = null;
                createEditTaskId = null;
                createTaskText.value = '';
                createTaskDate.value = '';
                createTaskStart.value = '';
                createTaskEnd.value = '';
                createTaskCategory.disabled = false;
                createTaskModalTitle.textContent = 'Nova tarefa';
                createTaskSave.innerHTML = '<i class="fas fa-plus"></i> Criar';
            });

            taskModalEl.addEventListener('hidden.bs.modal', () => {
                currentTaskRef = null;
                modalDraft = null;
                taskModalTitle.value = '';
                taskModalDesc.value = '';
                taskModalStart.value = '';
                taskModalEnd.value = '';
                taskModalPreview.innerHTML = '';
            });

            textInputs.forEach(id => {
                const element = document.getElementById(id);
                if (!element) {
                    return;
                }
                loadField(id);
                element.addEventListener('input', () => {
                    saveField(id, element.value);
                });
            });

            const storedSaved = localStorage.getItem('last-saved');
            if (storedSaved) {
                const date = new Date(storedSaved);
                if (!Number.isNaN(date.getTime())) {
                    lastSaved.textContent = `Salvo às ${formatTime(date)}`;
                }
            }

            const now = new Date();
            todayKey = formatDateKey(now.getFullYear(), now.getMonth() + 1, now.getDate());
            currentDayDate = new Date(now);
            calendarDate = new Date(now.getFullYear(), now.getMonth(), 1);
            const storedCalendar = localStorage.getItem('calendar-month');
            if (storedCalendar) {
                const parsed = new Date(storedCalendar);
                if (!Number.isNaN(parsed.getTime())) {
                    calendarDate = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
                }
            }
            currentMonthDate = new Date(calendarDate);
            monthTitle.textContent = formatMonthYear(currentMonthDate);
            currentYearDate = new Date(now.getFullYear(), 0, 1);
            tasks = loadTasks();
            recurringItems = loadRecurringItems();
            recurringDone = loadRecurringDone();
            const storedWeek = localStorage.getItem('weekly-start');
            if (storedWeek) {
                const parsedWeek = new Date(storedWeek);
                if (!Number.isNaN(parsedWeek.getTime())) {
                    currentWeekStart = getStartOfWeek(parsedWeek);
                }
            }
            if (!currentWeekStart) {
                currentWeekStart = getStartOfWeek(now);
            }
            updateMonthlyInputs();
            updateYearlyInputs();
            weatherCities = loadWeatherCities();
            selectedWeatherCityId = loadSelectedWeatherCity();
            renderWeatherCities();
            if (selectedWeatherCityId) {
                const city = weatherCities.find(item => item.id === selectedWeatherCityId);
                fetchWeatherForCity(city);
            }
            setInterval(() => {
                if (!selectedWeatherCityId) {
                    return;
                }
                const city = weatherCities.find(item => item.id === selectedWeatherCityId);
                fetchWeatherForCity(city);
            }, 3600000);
            financeExpenses = loadFinanceArray('finance-expenses');
            financeIncomes = loadFinanceArray('finance-incomes');
            financeInstallments = loadFinanceArray('finance-installments');
            financeRecurring = loadFinanceArray('finance-recurring');
            financeRecurringPayments = loadFinanceObject('finance-recurring-payments');
            financeCards = loadFinanceArray('finance-cards');
            financeCardPayments = loadFinanceObject('finance-card-payments');
            financeSavings = loadFinanceObject('finance-savings');
            shoppingLists = loadShoppingLists();
            shoppingSuggestions = loadShoppingSuggestions();
            const storedFinanceMonth = localStorage.getItem('finance-month');
            if (storedFinanceMonth) {
                const parsedFinance = new Date(storedFinanceMonth);
                if (!Number.isNaN(parsedFinance.getTime())) {
                    financeMonthDate = new Date(parsedFinance.getFullYear(), parsedFinance.getMonth(), 1);
                }
            }
            if (!financeMonthDate) {
                financeMonthDate = new Date(now.getFullYear(), now.getMonth(), 1);
            }
            financeReportMonthDate = new Date(financeMonthDate);
            renderFinance();
            renderFinanceReport();
            renderShoppingSuggestions();
            renderShoppingLists();
            updateDailyView();
            startClock();
            syncClock();
            setInterval(syncClock, 600000);

            document.getElementById('txt-monthly').addEventListener('input', (event) => {
                saveMonthlyNote(event.target.value);
            });

            document.getElementById('txt-yearly').addEventListener('input', (event) => {
                saveYearlyNote(event.target.value);
            });

            function shiftMonth(offset) {
                currentMonthDate = new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() + offset, 1);
                calendarDate = new Date(currentMonthDate);
                localStorage.setItem('calendar-month', calendarDate.toISOString());
                monthTitle.textContent = formatMonthYear(currentMonthDate);
                renderCalendar(calendarDate, tasks);
                updateMonthlyInputs();
            }

            monthPrev.addEventListener('click', () => {
                shiftMonth(-1);
            });

            monthNext.addEventListener('click', () => {
                shiftMonth(1);
            });

            dayPrev.addEventListener('click', () => {
                currentDayDate = new Date(currentDayDate.getFullYear(), currentDayDate.getMonth(), currentDayDate.getDate() - 1);
                updateDailyView();
            });

            dayNext.addEventListener('click', () => {
                currentDayDate = new Date(currentDayDate.getFullYear(), currentDayDate.getMonth(), currentDayDate.getDate() + 1);
                updateDailyView();
            });

            dayToday.addEventListener('click', () => {
                currentDayDate = new Date();
                updateDailyView();
            });

            monthToday.addEventListener('click', () => {
                const today = new Date();
                currentMonthDate = new Date(today.getFullYear(), today.getMonth(), 1);
                calendarDate = new Date(currentMonthDate);
                localStorage.setItem('calendar-month', calendarDate.toISOString());
                monthTitle.textContent = formatMonthYear(currentMonthDate);
                renderCalendar(calendarDate, tasks);
                updateMonthlyInputs();
            });

            yearPrev.addEventListener('click', () => {
                currentYearDate = new Date(currentYearDate.getFullYear() - 1, 0, 1);
                updateYearlyInputs();
            });

            yearNext.addEventListener('click', () => {
                currentYearDate = new Date(currentYearDate.getFullYear() + 1, 0, 1);
                updateYearlyInputs();
            });

            yearCurrent.addEventListener('click', () => {
                const today = new Date();
                currentYearDate = new Date(today.getFullYear(), 0, 1);
                updateYearlyInputs();
            });

            financePrev.addEventListener('click', () => {
                financeMonthDate = addMonths(financeMonthDate, -1);
                localStorage.setItem('finance-month', financeMonthDate.toISOString());
                renderFinance();
            });

            financeNext.addEventListener('click', () => {
                financeMonthDate = addMonths(financeMonthDate, 1);
                localStorage.setItem('finance-month', financeMonthDate.toISOString());
                renderFinance();
            });

            financeToday.addEventListener('click', () => {
                const today = new Date();
                financeMonthDate = new Date(today.getFullYear(), today.getMonth(), 1);
                localStorage.setItem('finance-month', financeMonthDate.toISOString());
                renderFinance();
            });

            financeEntryOpen.addEventListener('click', () => {
                financeEntryType.value = 'income';
                updateFinanceEntrySections('income');
                financeEntryModal.show();
            });

            financeEntryType.addEventListener('change', () => {
                updateFinanceEntrySections(financeEntryType.value);
            });

            financeIncomeAdd.addEventListener('click', () => {
                const description = financeIncomeDesc.value.trim();
                const amountCents = parseMoney(financeIncomeAmount.value);
                const dateKey = financeIncomeDate.value;
                if (!description || !amountCents || !dateKey) {
                    alert('Preencha descrição, valor e data da entrada.');
                    return;
                }
                financeIncomes.push({
                    id: `income-${Date.now()}`,
                    description,
                    amountCents,
                    dateKey
                });
                saveFinanceArray('finance-incomes', financeIncomes);
                financeIncomeDesc.value = '';
                financeIncomeAmount.value = '';
                renderFinance();
            });

            financeReportPrev.addEventListener('click', () => {
                financeReportMonthDate = addMonths(financeReportMonthDate, -1);
                renderFinanceReport();
            });

            financeReportNext.addEventListener('click', () => {
                financeReportMonthDate = addMonths(financeReportMonthDate, 1);
                renderFinanceReport();
            });

            financeReportToday.addEventListener('click', () => {
                const today = new Date();
                financeReportMonthDate = new Date(today.getFullYear(), today.getMonth(), 1);
                renderFinanceReport();
            });

            financeReportGenerate.addEventListener('click', () => {
                const monthKey = formatMonthKey(financeReportMonthDate);
                financeReportMonthInput.value = monthKey;
                financeReportModal.show();
            });

            financeReportApply.addEventListener('click', () => {
                if (!financeReportMonthInput.value) {
                    return;
                }
                financeReportMonthDate = parseMonthKey(financeReportMonthInput.value);
                financeReportModal.hide();
                renderFinanceReport();
            });

            financeReportExport.addEventListener('click', () => {
                document.body.classList.add('print-report');
                window.print();
            });

            window.addEventListener('afterprint', () => {
                document.body.classList.remove('print-report');
            });

            shoppingListAdd.addEventListener('click', () => {
                const name = shoppingListName.value.trim();
                if (!name) {
                    return;
                }
                const exists = shoppingLists.some(list => list.name.toLowerCase() === name.toLowerCase());
                if (exists) {
                    alert('Já existe uma lista com esse nome.');
                    return;
                }
                shoppingLists.push({
                    id: `list-${Date.now()}`,
                    name,
                    items: []
                });
                saveShoppingLists();
                shoppingListName.value = '';
                renderShoppingLists();
            });

            shoppingListName.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    shoppingListAdd.click();
                }
            });

            financeExpenseAdd.addEventListener('click', () => {
                const description = financeExpenseDesc.value.trim();
                const amountCents = parseMoney(financeExpenseAmount.value);
                const dateKey = financeExpenseDate.value;
                if (!description || !amountCents || !dateKey) {
                    alert('Preencha descrição, valor e data do gasto.');
                    return;
                }
                financeExpenses.push({
                    id: `expense-${Date.now()}`,
                    description,
                    amountCents,
                    dateKey
                });
                saveFinanceArray('finance-expenses', financeExpenses);
                financeExpenseDesc.value = '';
                financeExpenseAmount.value = '';
                renderFinance();
            });

            financeInstallAdd.addEventListener('click', () => {
                const description = financeInstallDesc.value.trim();
                const totalCents = parseMoney(financeInstallTotal.value);
                const installmentCount = Number(financeInstallCount.value);
                const purchaseDate = financeInstallDate.value;
                const cardId = financeInstallCard.value;
                if (!financeCards.length) {
                    alert('Cadastre um cartão antes de adicionar gastos parcelados.');
                    return;
                }
                if (!description || !totalCents || !installmentCount || !purchaseDate || !cardId) {
                    alert('Preencha descrição, valor total, parcelas, data e cartão.');
                    return;
                }
                financeInstallments.push({
                    id: `installment-${Date.now()}`,
                    description,
                    totalCents,
                    installmentCount,
                    purchaseDate,
                    cardId
                });
                saveFinanceArray('finance-installments', financeInstallments);
                financeInstallDesc.value = '';
                financeInstallTotal.value = '';
                financeInstallCount.value = '';
                renderFinance();
            });

            financeRecurringAdd.addEventListener('click', () => {
                const name = financeRecurringName.value.trim();
                const amountCents = parseMoney(financeRecurringAmount.value);
                const dueDay = Number(financeRecurringDay.value);
                const startDate = financeRecurringStart.value;
                const endDate = financeRecurringEnd.value;
                const totalMonths = Number(financeRecurringTotal.value);
                if (!name || !amountCents || !dueDay || !startDate) {
                    alert('Preencha nome, valor, dia de vencimento e início.');
                    return;
                }
                if (endDate && totalMonths) {
                    alert('Preencha apenas o término ou o total de meses, não ambos.');
                    return;
                }
                const startMonth = normalizeMonthKey(startDate);
                const endMonth = resolveRecurringEndMonth(startMonth, endDate, totalMonths);
                if (endMonth && compareMonthKeys(endMonth, startMonth) < 0) {
                    alert('O término não pode ser anterior ao início.');
                    return;
                }
                financeRecurring.push({
                    id: `bill-${Date.now()}`,
                    name,
                    amountCents,
                    dueDay,
                    startMonth,
                    endMonth,
                    totalMonths: totalMonths || null
                });
                saveFinanceArray('finance-recurring', financeRecurring);
                financeRecurringName.value = '';
                financeRecurringAmount.value = '';
                financeRecurringDay.value = '';
                financeRecurringEnd.value = '';
                financeRecurringTotal.value = '';
                renderFinance();
            });

            financeCardAdd.addEventListener('click', () => {
                const name = financeCardName.value.trim();
                const closingDay = Number(financeCardClose.value);
                const dueDay = Number(financeCardDue.value);
                if (!name || !closingDay || !dueDay) {
                    alert('Preencha nome, dia de fechamento e dia de vencimento.');
                    return;
                }
                financeCards.push({
                    id: `card-${Date.now()}`,
                    name,
                    closingDay,
                    dueDay
                });
                saveFinanceArray('finance-cards', financeCards);
                financeCardName.value = '';
                financeCardClose.value = '';
                financeCardDue.value = '';
                renderFinance();
            });

            financePaymentSave.addEventListener('click', () => {
                if (!financePaymentContext) {
                    financePaymentModal.hide();
                    return;
                }
                const { monthKey } = financePaymentContext;
                const overrideAmount = parseMoney(financePaymentAmount.value);
                const file = financePaymentFile.files[0];
                const finalize = (receipt) => {
                    if (financePaymentContext.type === 'card') {
                        const finalAmount = overrideAmount || financePaymentContext.amountCents || 0;
                        setCardPayment(monthKey, financePaymentContext.cardId, {
                            paidAt: new Date().toISOString(),
                            amountCents: finalAmount,
                            receipt
                        });
                    } else {
                        const bill = financeRecurring.find(item => item.id === financePaymentContext.billId);
                        const finalAmount = overrideAmount || (bill ? bill.amountCents : 0);
                        setRecurringPayment(monthKey, financePaymentContext.billId, {
                            paidAt: new Date().toISOString(),
                            amountCents: finalAmount,
                            receipt
                        });
                    }
                    financePaymentContext = null;
                    financePaymentModal.hide();
                    renderFinance();
                };
                if (!file) {
                    finalize(null);
                    return;
                }
                const reader = new FileReader();
                reader.onload = () => {
                    finalize({
                        name: file.name,
                        type: file.type,
                        dataUrl: reader.result
                    });
                };
                reader.readAsDataURL(file);
            });

            financePaymentModalEl.addEventListener('hidden.bs.modal', () => {
                financePaymentContext = null;
                financePaymentAmount.value = '';
                financePaymentFile.value = '';
            });

            financeRecurringEditSave.addEventListener('click', () => {
                const bill = financeRecurring.find(item => item.id === financeRecurringEditId);
                if (!bill) {
                    financeRecurringEditModal.hide();
                    return;
                }
                const name = financeRecurringEditName.value.trim();
                const amountCents = parseMoney(financeRecurringEditAmount.value);
                const dueDay = Number(financeRecurringEditDay.value);
                const startDate = financeRecurringEditStart.value;
                const endDate = financeRecurringEditEnd.value;
                const totalMonths = Number(financeRecurringEditTotal.value);
                if (!name || !amountCents || !dueDay) {
                    alert('Preencha nome, valor e dia de vencimento.');
                    return;
                }
                if (!startDate) {
                    alert('Preencha o início.');
                    return;
                }
                if (endDate && totalMonths) {
                    alert('Preencha apenas o término ou o total de meses, não ambos.');
                    return;
                }
                const startMonth = normalizeMonthKey(startDate);
                const endMonth = resolveRecurringEndMonth(startMonth, endDate, totalMonths);
                if (endMonth && compareMonthKeys(endMonth, startMonth) < 0) {
                    alert('O término não pode ser anterior ao início.');
                    return;
                }
                bill.name = name;
                bill.amountCents = amountCents;
                bill.dueDay = dueDay;
                bill.startMonth = startMonth;
                bill.endMonth = endMonth;
                bill.totalMonths = totalMonths || null;
                saveFinanceArray('finance-recurring', financeRecurring);
                financeRecurringEditModal.hide();
                renderFinance();
            });

            financeRecurringEditModalEl.addEventListener('hidden.bs.modal', () => {
                financeRecurringEditId = null;
                financeRecurringEditName.value = '';
                financeRecurringEditAmount.value = '';
                financeRecurringEditDay.value = '';
                financeRecurringEditStart.value = '';
                financeRecurringEditEnd.value = '';
                financeRecurringEditTotal.value = '';
            });

            weatherSearch.addEventListener('click', () => {
                searchWeatherCity();
            });

            weatherCityInput.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    searchWeatherCity();
                }
            });

            weatherCitySelect.addEventListener('change', () => {
                selectedWeatherCityId = weatherCitySelect.value;
                saveSelectedWeatherCity(selectedWeatherCityId);
                const city = weatherCities.find(item => item.id === selectedWeatherCityId);
                fetchWeatherForCity(city);
            });

            weatherRemove.addEventListener('click', () => {
                if (!selectedWeatherCityId) {
                    return;
                }
                weatherCities = weatherCities.filter(city => city.id !== selectedWeatherCityId);
                saveWeatherCities(weatherCities);
                selectedWeatherCityId = weatherCities[0]?.id || '';
                saveSelectedWeatherCity(selectedWeatherCityId);
                renderWeatherCities();
                if (selectedWeatherCityId) {
                    const city = weatherCities.find(item => item.id === selectedWeatherCityId);
                    fetchWeatherForCity(city);
                } else {
                    renderWeatherStatus('Adicione uma cidade para ver a previsão.', false);
                    weatherCards.innerHTML = '';
                }
            });

            weeklyPrev.addEventListener('click', () => {
                currentWeekStart = new Date(currentWeekStart);
                currentWeekStart.setDate(currentWeekStart.getDate() - 7);
                localStorage.setItem('weekly-start', currentWeekStart.toISOString());
                updateWeeklyView();
                renderNextWeekSummary();
            });

            weeklyNext.addEventListener('click', () => {
                currentWeekStart = new Date(currentWeekStart);
                currentWeekStart.setDate(currentWeekStart.getDate() + 7);
                localStorage.setItem('weekly-start', currentWeekStart.toISOString());
                updateWeeklyView();
                renderNextWeekSummary();
            });

            document.getElementById('export-data').addEventListener('click', () => {
                const data = {
                    fields: {},
                    checklists: {
                        monthly: monthlyChecklist,
                        yearly: yearlyChecklist
                    },
                    tasks: tasks,
                    recurring: {
                        items: recurringItems,
                        done: recurringDone
                    },
                    monthly: collectMonthlyStorage(),
                    yearly: collectYearlyStorage(),
                    calendar: {
                        month: localStorage.getItem('calendar-month')
                    },
                    finance: {
                        month: localStorage.getItem('finance-month'),
                        incomes: financeIncomes,
                        expenses: financeExpenses,
                        installments: financeInstallments,
                        recurring: financeRecurring,
                        recurringPayments: financeRecurringPayments,
                        cards: financeCards,
                        cardPayments: financeCardPayments,
                        savings: financeSavings
                    },
                    shopping: {
                        lists: shoppingLists,
                        suggestions: shoppingSuggestions
                    },
                    lastSaved: localStorage.getItem('last-saved')
                };

                textInputs.forEach(id => {
                    const value = localStorage.getItem(id);
                    if (value !== null) {
                        data.fields[id] = value;
                    }
                });

                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'planner-backup.json';
                link.click();
                URL.revokeObjectURL(url);
            });

            document.getElementById('import-data').addEventListener('change', (event) => {
                const file = event.target.files[0];
                if (!file) {
                    return;
                }
                const reader = new FileReader();
                reader.onload = (loadEvent) => {
                    try {
                        const data = JSON.parse(loadEvent.target.result);
                        if (data.fields) {
                            Object.entries(data.fields).forEach(([id, value]) => {
                                localStorage.setItem(id, value);
                            });
                        }
                        if (data.checklists) {
                            localStorage.setItem('monthly-checklist', JSON.stringify(data.checklists.monthly || []));
                            localStorage.setItem('yearly-checklist', JSON.stringify(data.checklists.yearly || []));
                        }
                        if (data.tasks) {
                            localStorage.setItem('tasks-v2', JSON.stringify(data.tasks));
                        } else {
                            if (data.dailyTasks) {
                                localStorage.setItem('daily-tasks', JSON.stringify(data.dailyTasks));
                            }
                            if (data.weeklyTasks) {
                                localStorage.setItem('weekly-tasks', JSON.stringify(data.weeklyTasks));
                            }
                            localStorage.removeItem('tasks-v2');
                        }
                        if (data.recurring) {
                            if (data.recurring.items) {
                                localStorage.setItem('recurring-items', JSON.stringify(data.recurring.items));
                            }
                            if (data.recurring.done) {
                                localStorage.setItem('recurring-done', JSON.stringify(data.recurring.done));
                            }
                        }
                        if (data.monthly) {
                            if (data.monthly.notes) {
                                Object.entries(data.monthly.notes).forEach(([monthKey, value]) => {
                                    localStorage.setItem(`monthly-note-${monthKey}`, value);
                                });
                            }
                            if (data.monthly.checklists) {
                                Object.entries(data.monthly.checklists).forEach(([monthKey, items]) => {
                                    localStorage.setItem(`monthly-checklist-${monthKey}`, JSON.stringify(items || []));
                                });
                            }
                        }
                        if (data.yearly) {
                            if (data.yearly.notes) {
                                Object.entries(data.yearly.notes).forEach(([yearKey, value]) => {
                                    localStorage.setItem(`yearly-note-${yearKey}`, value);
                                });
                            }
                            if (data.yearly.checklists) {
                                Object.entries(data.yearly.checklists).forEach(([yearKey, items]) => {
                                    localStorage.setItem(`yearly-checklist-${yearKey}`, JSON.stringify(items || []));
                                });
                            }
                        }
                        if (data.calendar) {
                            if (data.calendar.month) {
                                localStorage.setItem('calendar-month', data.calendar.month);
                            }
                            if (data.calendar.events) {
                                localStorage.setItem('calendar-events', JSON.stringify(data.calendar.events));
                            }
                        }
                        if (data.finance) {
                            if (data.finance.month) {
                                localStorage.setItem('finance-month', data.finance.month);
                            }
                            if (data.finance.incomes) {
                                localStorage.setItem('finance-incomes', JSON.stringify(data.finance.incomes));
                            }
                            if (data.finance.expenses) {
                                localStorage.setItem('finance-expenses', JSON.stringify(data.finance.expenses));
                            }
                            if (data.finance.installments) {
                                localStorage.setItem('finance-installments', JSON.stringify(data.finance.installments));
                            }
                            if (data.finance.recurring) {
                                localStorage.setItem('finance-recurring', JSON.stringify(data.finance.recurring));
                            }
                            if (data.finance.recurringPayments) {
                                localStorage.setItem('finance-recurring-payments', JSON.stringify(data.finance.recurringPayments));
                            }
                            if (data.finance.cards) {
                                localStorage.setItem('finance-cards', JSON.stringify(data.finance.cards));
                            }
                            if (data.finance.cardPayments) {
                                localStorage.setItem('finance-card-payments', JSON.stringify(data.finance.cardPayments));
                            }
                            if (data.finance.savings) {
                                localStorage.setItem('finance-savings', JSON.stringify(data.finance.savings));
                            }
                        }
                        if (data.shopping) {
                            if (data.shopping.lists) {
                                localStorage.setItem('shopping-lists', JSON.stringify(data.shopping.lists));
                            }
                            if (data.shopping.suggestions) {
                                localStorage.setItem('shopping-suggestions', JSON.stringify(data.shopping.suggestions));
                            }
                        }
                        if (data.lastSaved) {
                            localStorage.setItem('last-saved', data.lastSaved);
                        }
                        location.reload();
                    } catch (error) {
                        alert('Arquivo inválido.');
                    }
                };
                reader.readAsText(file);
            });

            document.getElementById('clear-week').addEventListener('click', () => {
                if (!confirm('Tem certeza que deseja limpar o planejamento semanal?')) {
                    return;
                }
                localStorage.removeItem('txt-weekly');
                const weeklyField = document.getElementById('txt-weekly');
                if (weeklyField) {
                    weeklyField.value = '';
                }
                const start = new Date(currentWeekStart);
                weeklyDays.forEach((day, index) => {
                    const date = new Date(start);
                    date.setDate(start.getDate() + index);
                    const dateKey = formatDateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
                    tasks = tasks.filter(task => !(task.category === 'weekly' && task.dateKey === dateKey));
                });
                saveTasks();
                refreshAllViews();
                updateLastSaved();
                showSavedFeedback();
            });

            document.getElementById('clear-month').addEventListener('click', () => {
                if (!confirm('Tem certeza que deseja limpar o planejamento mensal?')) {
                    return;
                }
                const monthKey = getMonthKey(currentMonthDate);
                localStorage.removeItem(`monthly-note-${monthKey}`);
                localStorage.removeItem(`monthly-checklist-${monthKey}`);
                document.getElementById('txt-monthly').value = '';
                monthlyChecklist.length = 0;
                renderChecklist('monthly-checklist', monthlyChecklist, 'all');
                renderMonthlySummary();
                updateLastSaved();
                showSavedFeedback();
            });

            document.getElementById('toggle-focus').addEventListener('click', () => {
                document.body.classList.toggle('focus-mode');
            });

            document.getElementById('exit-focus').addEventListener('click', () => {
                document.body.classList.remove('focus-mode');
            });

            document.addEventListener('keydown', (event) => {
                if (event.ctrlKey && !event.shiftKey && !event.altKey) {
                    if (event.key.toLowerCase() === 's') {
                        event.preventDefault();
                        showSavedFeedback();
                        updateLastSaved();
                    }
                    if (['1', '2', '3', '4'].includes(event.key)) {
                        event.preventDefault();
                        const map = {
                            '1': 'daily-tab',
                            '2': 'weekly-tab',
                            '3': 'monthly-tab',
                            '4': 'yearly-tab'
                        };
                        const button = document.getElementById(map[event.key]);
                        if (button) {
                            button.click();
                        }
                    }
                }
            });
        });
