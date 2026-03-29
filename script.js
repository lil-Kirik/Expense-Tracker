const balance = document.querySelector('.mainBalance')
const income = document.querySelector('.incomeBalance')
const expense = document.querySelector('.expenseBalance')

const sum = document.getElementById('sum');
const description = document.getElementById('description');
const category = document.getElementById('category');
const typeBtns = document.querySelectorAll('.btn');
const containerHistory = document.querySelector('.history')
const inAc = document.querySelector('active')
const exDis = document.querySelector('disactive')

const addBtn = document.querySelector('.add')

const balanceFilters = document.querySelectorAll('.balanceBtn')
// Переменная для сохранение записи которые я написал в форм
const localTransaction = localStorage.getItem('transactions');
let transactions = JSON.parse(localTransaction) || [];

let currentType = '';
let currentFilter = "all";

const categoryIcon = {
    "Зарплата": "💼",
    "Продукты": "🍔",
    "Жильё": "🏠",
    "Развлечения": "🎮",
    "Еда": "🍔",
    "Прочее": "💼",
}

renderAll();
updateBalace();

function renderAll() {
    containerHistory.innerHTML = "";

    const filtered = transactions.filter(item => {
        if(currentFilter === "all") {
            return true;
        } else {
            return currentFilter === item.type;
        }
    })
    filtered.forEach(item => renderTransaction(item))
    currentFilter = ''
}


balanceFilters.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.type;
        renderAll()
    })
})

function renderTransaction(oneTransaction) {
    const list = document.createElement('div');
    list.classList.add('list');
    const left = document.createElement('div');
    left.classList.add('left');
    const containerImg = document.createElement('div');
    containerImg.classList.add('containerImg');
    const img = document.createElement('p');
    img.classList.add('img');
    img.textContent = categoryIcon[oneTransaction.category];

    const text = document.createElement('div');
    text.classList.add('text');
    const descriptionListCard = document.createElement('p');
    descriptionListCard.classList.add('descriptionListCard');
    descriptionListCard.textContent = oneTransaction.description;
    const categoryListCard = document.createElement('p');
    categoryListCard.classList.add('categoryListCard');
    categoryListCard.textContent = oneTransaction.category;
    
    const right = document.createElement('div');
    right.classList.add('right');
    const sumListCard = document.createElement('p');
    sumListCard.classList.add('sumListCard');
    
    if(oneTransaction.type === 'income') {
        sumListCard.classList.add('plus')
        sumListCard.textContent = '+ ' + oneTransaction.sum.toLocaleString('ru-RU') + " руб.";
    } else {
        sumListCard.classList.add('minus')
        sumListCard.textContent = '- ' + oneTransaction.sum.toLocaleString('ru-RU') + " руб.";
    }
    const dateListCard = document.createElement('p');
    dateListCard.classList.add('dateListCard');
    dateListCard.textContent = oneTransaction.date;

    containerImg.append(img);
    text.append(descriptionListCard, categoryListCard);
    left.append(containerImg, text);
    right.append(sumListCard, dateListCard)
    list.append(left, right)
    containerHistory.append(list)

    console.log(oneTransaction)
    
}

function updateBalace() {
    const totalIncome = transactions.filter(item => item.type === "income")
                                    .reduce((acc, item) => acc + item.sum, 0);
    income.textContent = "+" + totalIncome.toLocaleString('ru-RU') + " руб.";

    const totalExpense = transactions.filter(item => item.type === "expense")
                                    .reduce((acc, item) => acc - item.sum, 0);
    expense.textContent = totalExpense.toLocaleString('ru-RU') + " руб.";

    const totalBalance = transactions.reduce((acc = 0, item) => {
        if (item.type === "income") {
            return acc + item.sum
        } else {
            return acc - item.sum
        }
    }, 0)
    balance.textContent = totalBalance.toLocaleString('ru-RU') + " руб.";
}

typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentType = btn.dataset.type;
        if (btn.dataset.type == 'income') {
            typeBtns.forEach(el => el.classList.remove('disactive'));
            btn.classList.add('active')
        } else {
            typeBtns.forEach(el => el.classList.remove('active'));
            btn.classList.add('disactive')
        }
    })
})

addBtn.addEventListener('click', function() {
    if(sum.value == '' || description.value == "" || category.value == "" || currentType == ""){
        return false;
    }
    const date = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const coolDate = date.toLocaleString('ru-RU', options);
    let oneTransaction = {
        id: transactions.length + 1,
        sum: +sum.value,
        description: description.value,
        category: category.value,
        type: currentType,
        date: coolDate,
    }
    
    transactions.push(oneTransaction)
    localStorage.setItem("transactions", JSON.stringify(transactions))
    
    renderTransaction(oneTransaction)
    updateBalace()

    sum.value = "";
    description.value = "";
    category.value = "";
    currentType = "";
    typeBtns.forEach(el => el.classList.remove('disactive') || el.classList.remove('active'));
})

