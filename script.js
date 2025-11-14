let transactions = [];

function addTransaction() {
  const type = document.getElementById("type").value;
  const description = document.getElementById("description").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (!description || isNaN(amount)) {
    alert("Preencha todos os campos!");
    return;
  }

  const transaction = { type, description, amount };
  transactions.push(transaction);
  updateList();
  updateBalance();
  clearFields();
}

function updateList() {
  const list = document.getElementById("transaction-list");
  list.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.textContent = `${t.type.toUpperCase()}: ${t.description} - R$ ${t.amount.toFixed(2)}`;
    list.appendChild(li);
  });
}

function updateBalance() {
  const total = transactions.reduce((acc, t) => {
    return t.type === "receita" ? acc + t.amount : acc - t.amount;
  }, 0);

  document.getElementById("balance").textContent = `Saldo: R$ ${total.toFixed(2)}`;
}

function clearFields() {
  document.getElementById("description").value = "";
  document.getElementById("amount").value = "";
}
