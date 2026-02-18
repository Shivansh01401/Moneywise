document.addEventListener('DOMContentLoaded', function() {
    // Initialize elements
    const modal = document.getElementById('expenseModal');
    const addExpenseBtn = document.getElementById('add-expense-btn');
    const closeModal = document.querySelector('.close-modal');
    const cancelBtn = document.getElementById('cancelExpense');
    const expenseForm = document.getElementById('expenseForm');

    // Animate progress bars
    setTimeout(function() {
        const savingsProgress = document.getElementById('savings-progress');
        const budgetProgress = document.getElementById('budget-progress');
        if (savingsProgress) savingsProgress.style.width = '50%';
        if (budgetProgress) budgetProgress.style.width = '70%';
    }, 300);

    // Modal handlers
    if (addExpenseBtn && modal) {
        addExpenseBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'flex';
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    if (cancelBtn && modal) {
        cancelBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    // Form submission
    if (expenseForm && modal) {
        expenseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Expense added successfully!');
            modal.style.display = 'none';
            this.reset();
        });
    }

    // Notification after 5 seconds
    // setTimeout(function() {
    //     showNotification("New financial tip available!", "Check out our new lesson on smart shopping.");
    // }, 5000);
});

// Notification function
function showNotification(title, message) {
    console.log(`Notification: ${title} - ${message}`);
    alert(`${title}\n${message}`);
}

// Get the modal
var modal = document.getElementById("expenseModal");

// Get the button that opens the modal
var btn = document.getElementById("add-expense-btn");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-modal")[0];
 
// When the user clicks the button, open the modal
btn.onclick = function() {
  modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Add event listener to the expense form
document.getElementById("expenseForm").addEventListener("submit", function(event) {
  event.preventDefault();
  var expenseName = document.getElementById("expenseName").value;
  var expenseAmount = document.getElementById("expenseAmount").value;
  var expenseCategory = document.getElementById("expenseCategory").value;
  var expenseDate = document.getElementById("expenseDate").value;

  // Add expense to the recent activities section
  var activitiesSection = document.querySelector(".activities");
  var newActivity = document.createElement("div");
  newActivity.classList.add("activity-item");
  newActivity.innerHTML = `
    <div class="activity-icon">
      <i class="fas fa-money-bill-wave"></i>
    </div>
    <div class="activity-details">
      <div class="activity-title">` + expenseName + `</div>
      <div class="activity-description">` + expenseCategory + `</div>
    </div>
    <div class="activity-time">Just now</div >
  `;
  activitiesSection.appendChild(newActivity);

  // Clear the form fields
  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
  document.getElementById("expenseCategory").value = "";
  document.getElementById("expenseDate").value = "";

  // Close the modal
  modal.style.display = "none";
});

// js for budgeting.html
let totalBudget = 0;
let expenses = [];
let spent = 0;

const budgetForm = document.getElementById('budgetForm');
const budgetAmount = document.getElementById('budgetAmount');

const expenseForm = document.getElementById('expenseEntryForm');
const expenseName = document.getElementById('expenseName');
const expenseValue = document.getElementById('expenseValue');

budgetForm.addEventListener('submit', function (e) {
    e.preventDefault();
    totalBudget = parseFloat(budgetAmount.value);
    updateBudgetDisplay();
    budgetForm.reset();
});

expenseForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = expenseName.value;
    const amount = parseFloat(expenseValue.value);
    expenses.push({ name, amount });
    spent += amount;
    updateBudgetDisplay();
    expenseForm.reset();
});

function updateBudgetDisplay() {
    const remaining = totalBudget - spent;

    document.querySelector('.cards-container').innerHTML = `
        <div class="card">
            <div class="card-header"><h3>Total Budget</h3><i class="fas fa-wallet"></i></div>
            <div class="card-body"><p>$${totalBudget.toFixed(2)}</p></div>
        </div>
        <div class="card">
            <div class="card-header"><h3>Spent</h3><i class="fas fa-shopping-cart"></i></div>
            <div class="card-body"><p>$${spent.toFixed(2)}</p></div>
        </div>
        <div class="card">
            <div class="card-header"><h3>Remaining</h3><i class="fas fa-coins"></i></div>
            <div class="card-body"><p>$${remaining.toFixed(2)}</p></div>
        </div>
    `;
}


let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

// Auto-slide every 5 sec
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);