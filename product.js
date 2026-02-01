function addRow() {
    const tbody = document.querySelector("#productTable tbody");
    const row = document.createElement("tr");

    row.innerHTML = `
    <td><input type="text" placeholder="商品名"></td>
    <td><input type="number" value="0" min="0" onchange="updateTotal(this)"></td>
    <td><input type="number" value="0" min="0" onchange="updateTotal(this)"></td>
    <td class="subtotal">0</td>
    <td><button onClick="deleteRow(this)">削除</button></td>
    `;

    tbody.appendChild(row);
}

function updateTotal(input) {
    const row = input.closest("tr");
    const price = row.children[1].querySelector("input").value;
    const qty = row.children[2].querySelector("input").value;
    const subtotal = price * qty;

    row.querySelector(".subtotal").textContent = subtotal;

    updateGrandTotal();
}

function updateGrandTotal() {
    let total = 0;
    document.querySelectorAll(".subtotal").forEach(cell => {
        total += Number(cell.textContent);
    });
    document.getElementById("grandTotal").textContent = total;
}

function deleteRow(btn) {
    btn.closest("tr").remove();
    updateGrandTotal();
}