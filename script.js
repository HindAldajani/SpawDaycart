document.addEventListener("DOMContentLoaded", () => {
    const table = document.querySelector("table");
    const productSelect = document.getElementById("Product");
    const submitBtn = document.querySelector("button");

    function calculateCartTotal() {
        const rows = table.querySelectorAll("tr");
        let total = 0;

        for (let i = 1; i < rows.length; i++) {
            const cells = rows[i].querySelectorAll("td");
            if (cells.length >= 3) {
                const priceText = cells[2].textContent.trim();
                const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
                if (!isNaN(price)) {
                    total += price;
                }
            }
        }

        const totalRow = document.createElement("tr");
        totalRow.style.fontWeight = "bold";
        totalRow.style.backgroundColor = "#FAF0E6";
        totalRow.innerHTML = `
            <td colspan="2" style="text-align: right;">Total Cart Price:</td>
            <td>${total} SAR</td>
        `;
        table.appendChild(totalRow);
    }

    productSelect.addEventListener("change", () => {
        const selectedValue = productSelect.value.toLowerCase();
        const rows = table.querySelectorAll("tr");

        rows.forEach((row, index) => {
            if (index === 0 || row.cells.length < 3) return;

            const productName = row.cells[1].textContent.toLowerCase();
            if (productName.includes(selectedValue)) {
                row.style.backgroundColor = "#f5ebe0";
            } else {
                row.style.backgroundColor = "";
            }
        });
    });

    submitBtn.addEventListener("click", () => {
        const chosenService = productSelect.value;
        alert(`Thanks for choosing and working with us! You selected: ${chosenService}`);
    });

    calculateCartTotal();
});