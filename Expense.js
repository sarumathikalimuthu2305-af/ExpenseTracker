let incomes = JSON.parse(localStorage.getItem("incomes")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const savingsEl = document.getElementById("savings");
const chart = document.getElementById("chart");
const pieChart = document.getElementById("pieChart");

const incomeModal = document.getElementById("incomeModal");
const incomeList = document.getElementById("incomeList");
const expenseModal = document.getElementById("expenseModal");
const expenseList = document.getElementById("expenseList");

const monthPicker = document.getElementById("monthPicker");

function getSelectedMonth() {
    return monthPicker.value || new Date().toISOString().slice(0,7);
}

function filterByMonth(data){
    const month = getSelectedMonth();
    return data.filter(d => d.date.startsWith(month));
}

function addIncome(){
    const amount = document.getElementById("incomeAmount").value;
    const date = document.getElementById("incomeDate").value;

    if(!amount || !date){
        alert("Fill all income details");
        return;
    }

    incomes.push({amount:+amount, date});
    localStorage.setItem("incomes", JSON.stringify(incomes));

    document.getElementById("incomeAmount").value="";
    document.getElementById("incomeDate").value="";

    calculate();
}

function addExpense(){
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;
    const date = document.getElementById("expenseDate").value;

    if(!amount || !category || !date){
        alert("Fill all expense details");
        return;
        
    }

    expenses.push({amount:+amount, category, date});
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("expenseAmount").value="";
    document.getElementById("expenseCategory").value="";
    document.getElementById("expenseDate").value="";

    calculate();
}

function calculate(){
    const monthIncome = filterByMonth(incomes);
    const monthExpense = filterByMonth(expenses);

    const totalIncome = monthIncome.reduce((s,i)=>s+i.amount,0);
    const totalExpense = monthExpense.reduce((s,e)=>s+e.amount,0);
    const savings = totalIncome - totalExpense;

    totalIncomeEl.innerText = totalIncome;
    totalExpenseEl.innerText = totalExpense;
    savingsEl.innerText = savings;

    drawBar(totalIncome, totalExpense);
    drawPie(monthExpense);
}

function drawBar(income, expense){
    const ctx = chart.getContext("2d");
    ctx.clearRect(0,0,chart.width,chart.height);

    const max = Math.max(income, expense, 1);
    const incomeBar = (income/max)*150;
    const expenseBar = (expense/max)*150;

    ctx.fillStyle="green";
    ctx.fillRect(100, 180-incomeBar, 60, incomeBar);
    ctx.fillText("Income",105,195);

    ctx.fillStyle="red";
    ctx.fillRect(240,180-expenseBar,60,expenseBar);
    ctx.fillText("Expense",235,195);
}



function openExpensePopup(){
    expenseList.innerHTML="";
    const monthExpense = filterByMonth(expenses);
    if(monthExpense.length ===0){
        expenseList.innerHTML="<li>No expenses this month </li>";
    } else {
        monthExpense.forEach(e=>{
            expenseList.innerHTML+=`<li>₹${e.amount} - ${e.category} (${e.date})</li>`;
        });
    }
    expenseModal.style.display="flex";
}

function closeExpensePopup(){ expenseModal.style.display="none"; }

function openIncomePopup(){
    incomeList.innerHTML="";
    const monthIncome = filterByMonth(incomes);
    if(monthIncome.length ===0){
        incomeList.innerHTML="<li>No income this month </li>";
    } else {
        monthIncome.forEach(i=>{
            incomeList.innerHTML+=`<li>₹${i.amount} (${i.date})</li>`;
        });
    }
    incomeModal.style.display="flex";
}

function closeIncomePopup(){ incomeModal.style.display="none"; }

monthPicker.addEventListener("change", calculate);

calculate();
