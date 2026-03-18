
const themeToggle = document.getElementById('theme-toggle')
const themeIcon = document.querySelector('.theme-icon')

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme')

  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'light')
    themeIcon.textContent = '🌙'
  } else {
    document.documentElement.setAttribute('data-theme', 'dark')
    themeIcon.textContent = '☀️'
  }

})

const people = []
const expenses = []

const personInput = document.getElementById('person-input')
const addPersonBtn = document.getElementById('add-person-btn')
const peopleList = document.getElementById('people-list')
const expensePayer = document.getElementById('expense-payer')

addPersonBtn.addEventListener('click', () => {

  const name = personInput.value.trim()


  if (name === '') return

  if (people.includes(name)) {
    alert(`${name} is already in the list!`)
    return
  }
  people.push(name)

  personInput.value = ''

  renderPeople()
  updatePayerDropdown()

})

personInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addPersonBtn.click()
})

function renderPeople() {
  peopleList.innerHTML = ''

  people.forEach((person) => {
    const li = document.createElement('li')
    li.textContent = person
    peopleList.appendChild(li)
  })
}

function updatePayerDropdown() {
  expensePayer.innerHTML = ''

  people.forEach((person) => {
    const option = document.createElement('option')
    option.value = person
    option.textContent = person
    expensePayer.appendChild(option)
  })
}

const expenseDesc = document.getElementById('expense-desc')
const expenseAmount = document.getElementById('expense-amount')
const addExpenseBtn = document.getElementById('add-expense-btn')
const expensesList = document.getElementById('expenses-list')

addExpenseBtn.addEventListener('click', () => {

  const desc = expenseDesc.value.trim()
  const amount = parseFloat(expenseAmount.value)
  const payer = expensePayer.value

  if (desc === '') {
    alert('Please describe what the expense was for.')
    return
  }

  if (isNaN(amount) || amount <= 0) {
    alert('Please enter a valid amount.')
    return
  }

  if (people.length < 2) {
    alert('Add at least 2 people before adding expenses.')
    return
  }

  const expense = {
    desc: desc,
    amount: amount,
    payer: payer
  }

  expenses.push(expense)

  expenseDesc.value = ''
  expenseAmount.value = ''


  renderExpenses()

})

expenseDesc.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addExpenseBtn.click()
})

expenseAmount.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addExpenseBtn.click()
})

function renderExpenses() {
  expensesList.innerHTML = ''

  expenses.forEach((expense) => {
    const li = document.createElement('li')
    li.textContent = `${expense.payer} paid R${expense.amount.toFixed(2)} for ${expense.desc}`
    expensesList.appendChild(li)
  })
}

const calculateBtn = document.getElementById('calculate-btn')
const resultsOutput = document.getElementById('results-output')

calculateBtn.addEventListener('click', () => {


  if (people.length < 2) {
    alert('Add at least 2 people first.')
    return
  }

  if (expenses.length === 0) {
    alert('Add at least one expense first.')
    return
  }

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const fairShare = totalSpent / people.length

  
  const balances = {}

  people.forEach((person) => {
    balances[person] = 0
  })

  expenses.forEach((expense) => {
    balances[expense.payer] += expense.amount
  })

  people.forEach((person) => {
    balances[person] -= fairShare
  })

  const debtors = []
  const creditors = []

  people.forEach((person) => {
    const balance = parseFloat(balances[person].toFixed(2))
    if (balance < 0) {
      debtors.push({ name: person, amount: Math.abs(balance) })
    } else if (balance > 0) {
      creditors.push({ name: person, amount: balance })
    }
  })

 
  const transactions = []

  while (debtors.length > 0 && creditors.length > 0) {

    const debtor = debtors[0]
    const creditor = creditors[0]

    const amount = Math.min(debtor.amount, creditor.amount)

    transactions.push({
      from: debtor.name,
      to: creditor.name,
      amount: amount
    })

    debtor.amount -= amount
    creditor.amount -= amount

    if (debtor.amount < 0.01) debtors.shift()
    if (creditor.amount < 0.01) creditors.shift()

  }

 
  renderResults(transactions)

})

function renderResults(transactions) {
  resultsOutput.innerHTML = ''

  if (transactions.length === 0) {
    const div = document.createElement('div')
    div.className = 'no-debts'
    div.textContent = '✓ Everyone is settled up. No payments needed!'
    resultsOutput.appendChild(div)
    return
  }

  transactions.forEach((transaction) => {
    const div = document.createElement('div')
    div.className = 'result-item'
    div.innerHTML = `<strong>${transaction.from}</strong> owes <strong>${transaction.to}</strong> → <strong>R${transaction.amount.toFixed(2)}</strong>`
    resultsOutput.appendChild(div)
  })
}



const resetBtn = document.getElementById('reset-btn')

resetBtn.addEventListener('click', () => {
  if (!confirm('Start over? This will clear everything.')) return

  people.length = 0
  expenses.length = 0

  peopleList.innerHTML = ''
  expensesList.innerHTML = ''
  expensePayer.innerHTML = ''
  resultsOutput.innerHTML = ''
})