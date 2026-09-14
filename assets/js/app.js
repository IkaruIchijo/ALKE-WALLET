$(document).ready(function () {
  validateSession();

  initializeLogin();
  initializeMenu();
  initializeDeposit();
  initializeSendMoney();
  initializeTransactions();
  initializeLogout();
});

/* ==============================
   Datos base
================================= */

const demoUser = {
  email: "demo@alkewallet.cl",
  password: "123456"
};

/* ==============================
   Utilidades generales
================================= */

function formatCurrency(amount) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP"
  }).format(amount);
}

function getBalance() {
  return Number(localStorage.getItem("balance")) || 0;
}

function setBalance(amount) {
  localStorage.setItem("balance", amount.toString());
}

function getTransactions() {
  return JSON.parse(localStorage.getItem("transactions")) || [];
}

function saveTransactions(transactions) {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction(type, amount) {
  const transactions = getTransactions();

  transactions.unshift({
    type: type,
    amount: amount,
    date: new Date().toLocaleDateString("es-CL")
  });

  saveTransactions(transactions);
}

function getContacts() {
  const savedContacts = JSON.parse(localStorage.getItem("contacts"));

  if (savedContacts && savedContacts.length > 0) {
    return savedContacts;
  }

  const defaultContacts = [
    {
      name: "María González",
      account: "maria@correo.com"
    },
    {
      name: "Carlos Pérez",
      account: "carlos@correo.com"
    },
    {
      name: "Ana Silva",
      account: "ana@correo.com"
    }
  ];

  localStorage.setItem("contacts", JSON.stringify(defaultContacts));
  return defaultContacts;
}

function saveContacts(contacts) {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

/* ==============================
   Sesión
================================= */

function validateSession() {
  const currentPage = window.location.pathname;
  const isLoginPage = currentPage.includes("login.html") || currentPage.includes("index.html");
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn && !isLoginPage) {
    window.location.href = "login.html";
  }
}

function initializeLogout() {
  $("#logoutButton").on("click", function () {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    window.location.href = "login.html";
  });
}

/* ==============================
   Login
================================= */

function initializeLogin() {
  $("#loginForm").on("submit", function (event) {
    event.preventDefault();

    const email = $("#email").val().trim();
    const password = $("#password").val().trim();

    if (email === demoUser.email && password === demoUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      if (!localStorage.getItem("balance")) {
        localStorage.setItem("balance", "250000");
      }

      if (!localStorage.getItem("transactions")) {
        const initialTransactions = [
          {
            type: "Depósito inicial",
            amount: 250000,
            date: new Date().toLocaleDateString("es-CL")
          }
        ];

        localStorage.setItem("transactions", JSON.stringify(initialTransactions));
      }

      window.location.href = "menu.html";
    } else {
      $("#loginMessage").removeClass("d-none").hide().fadeIn();
    }
  });
}

/* ==============================
   Menú principal
================================= */

function initializeMenu() {
  if ($("#balanceText").length) {
    loadMenuData();
  }
}

function loadMenuData() {
  const balance = getBalance();
  const userEmail = localStorage.getItem("userEmail") || "usuario@correo.com";
  const transactions = getTransactions();

  $("#balanceText").text(formatCurrency(balance));
  $("#userEmailText").text(userEmail);

  const lastTransactionsContainer = $("#lastTransactions");
  lastTransactionsContainer.empty();

  if (transactions.length === 0) {
    lastTransactionsContainer.html(`
      <p class="text-muted mb-0">Aún no tienes movimientos registrados.</p>
    `);
    return;
  }

  transactions.slice(0, 4).forEach(function (transaction) {
    const amountClass = transaction.amount >= 0 ? "positive" : "negative";
    const amountSign = transaction.amount >= 0 ? "+" : "";

    lastTransactionsContainer.append(`
      <div class="transaction-item">
        <div>
          <p class="transaction-title mb-0">${transaction.type}</p>
          <span class="transaction-date">${transaction.date}</span>
        </div>
        <div class="transaction-amount ${amountClass}">
          ${amountSign}${formatCurrency(transaction.amount)}
        </div>
      </div>
    `);
  });
}

/* ==============================
   Depósitos
================================= */

function initializeDeposit() {
  if ($("#depositBalanceText").length) {
    loadDepositData();
  }

  $("#depositForm").on("submit", function (event) {
    event.preventDefault();

    const amount = Number($("#depositAmount").val());
    const description = $("#depositDescription").val().trim();

    if (amount <= 0 || isNaN(amount)) {
      showDepositMessage("Ingresa un monto válido para depositar.", "danger");
      return;
    }

    const currentBalance = getBalance();
    const newBalance = currentBalance + amount;

    setBalance(newBalance);

    const transactionDescription = description || "Depósito de fondos";
    addTransaction(transactionDescription, amount);

    $("#depositBalanceText").text(formatCurrency(newBalance));
    $("#depositAmount").val("");
    $("#depositDescription").val("");

    showDepositMessage("Depósito realizado correctamente.", "success");
  });
}

function loadDepositData() {
  const balance = getBalance();
  $("#depositBalanceText").text(formatCurrency(balance));
}

function showDepositMessage(message, type) {
  $("#depositMessage")
    .removeClass("d-none alert-success alert-danger")
    .addClass(`alert-${type}`)
    .text(message)
    .hide()
    .fadeIn();
}

/* ==============================
   Enviar dinero y contactos
================================= */

function initializeSendMoney() {
  if ($("#sendBalanceText").length) {
    loadSendMoneyData();
  }

  $("#contactForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#contactName").val().trim();
    const account = $("#contactAccount").val().trim();

    if (name === "" || account === "") {
      return;
    }

    const contacts = getContacts();

    contacts.push({
      name: name,
      account: account
    });

    saveContacts(contacts);

    $("#contactName").val("");
    $("#contactAccount").val("");

    loadSendMoneyData();

    $("#contactsContainer").hide().fadeIn();
  });

  $("#sendMoneyForm").on("submit", function (event) {
    event.preventDefault();

    const contactName = $("#contactSearch").val().trim();
    const amount = Number($("#sendAmount").val());
    const description = $("#sendDescription").val().trim();
    const currentBalance = getBalance();

    if (contactName === "") {
      showSendMoneyMessage("Selecciona o escribe un contacto.", "danger");
      return;
    }

    if (amount <= 0 || isNaN(amount)) {
      showSendMoneyMessage("Ingresa un monto válido para enviar.", "danger");
      return;
    }

    if (amount > currentBalance) {
      showSendMoneyMessage("Saldo insuficiente para realizar la transferencia.", "danger");
      return;
    }

    const newBalance = currentBalance - amount;
    setBalance(newBalance);

    const transactionDescription = description || `Transferencia a ${contactName}`;
    addTransaction(transactionDescription, amount * -1);

    $("#sendBalanceText").text(formatCurrency(newBalance));
    $("#contactSearch").val("");
    $("#sendAmount").val("");
    $("#sendDescription").val("");

    showSendMoneyMessage("Transferencia realizada correctamente.", "success");
  });
}

function loadSendMoneyData() {
  const balance = getBalance();
  const contacts = getContacts();

  $("#sendBalanceText").text(formatCurrency(balance));

  const contactsContainer = $("#contactsContainer");
  const contactsList = $("#contactsList");

  contactsContainer.empty();
  contactsList.empty();

  contacts.forEach(function (contact) {
    const contactAccount = contact.account || contact.email || "Sin cuenta registrada";

    contactsContainer.append(`
      <div class="contact-item">
        <div>
          <p class="contact-name">${contact.name}</p>
          <p class="contact-account mb-0">${contactAccount}</p>
        </div>
        <span class="contact-badge">Contacto</span>
      </div>
    `);

    contactsList.append(`
      <option value="${contact.name}">
    `);
  });
}

function showSendMoneyMessage(message, type) {
  $("#sendMoneyMessage")
    .removeClass("d-none alert-success alert-danger")
    .addClass(`alert-${type}`)
    .text(message)
    .hide()
    .fadeIn();
}

/* ==============================
   Historial de movimientos
================================= */

function initializeTransactions() {
  if ($("#transactionsTableBody").length) {
    loadTransactionsPage();
  }

  $("#clearTransactionsButton").on("click", function () {
    const confirmClear = confirm("¿Seguro que deseas limpiar el historial de movimientos?");

    if (!confirmClear) {
      return;
    }

    localStorage.setItem("transactions", JSON.stringify([]));
    loadTransactionsPage();
  });
}

function loadTransactionsPage() {
  const balance = getBalance();
  const transactions = getTransactions();

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(function (transaction) {
    if (transaction.amount >= 0) {
      totalIncome += transaction.amount;
    } else {
      totalExpense += Math.abs(transaction.amount);
    }
  });

  $("#transactionsBalanceText").text(formatCurrency(balance));
  $("#incomeText").text(formatCurrency(totalIncome));
  $("#expenseText").text(formatCurrency(totalExpense));

  const tableBody = $("#transactionsTableBody");
  tableBody.empty();

  if (transactions.length === 0) {
    $("#emptyTransactionsMessage").removeClass("d-none");
    return;
  }

  $("#emptyTransactionsMessage").addClass("d-none");

  transactions.forEach(function (transaction) {
    const amountClass = transaction.amount >= 0 ? "movement-positive" : "movement-negative";
    const amountSign = transaction.amount >= 0 ? "+" : "";

    tableBody.append(`
      <tr>
        <td>
          <span class="movement-description">${transaction.type}</span>
        </td>
        <td>
          <span class="movement-date">${transaction.date}</span>
        </td>
        <td class="text-end">
          <span class="${amountClass}">
            ${amountSign}${formatCurrency(transaction.amount)}
          </span>
        </td>
      </tr>
    `);
  });
}
