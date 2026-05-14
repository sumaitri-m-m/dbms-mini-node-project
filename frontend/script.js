const API_URL = 'http://localhost:5000/api/expenses';

fetchExpenses();


// FETCH ALL EXPENSES
async function fetchExpenses() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }

        const expenses = await response.json();

        const table =
            document.getElementById('expenseTable');

        let total = 0;

        let rows = '';

        expenses.forEach(expense => {

            total += Number(expense.amount);

            rows += `
                <tr>

                    <td>${expense.title}</td>

                    <td>₹ ${expense.amount}</td>

                    <td>${expense.category}</td>

                    <td>
                        ${expense.expense_date
                            ? expense.expense_date.split('T')[0]
                            : 'No Date'}
                    </td>

                    <td>

                        <button
                            class="delete-btn"
                            onclick="deleteExpense(${expense.id})">

                            Delete

                        </button>

                    </td>

                </tr>
            `;
        });

        table.innerHTML = rows;

        document.getElementById('total').innerText =
            total.toFixed(2);

    } catch (error) {

        console.log('Error:', error);
    }
}



// ADD EXPENSE
async function addExpense() {

    const title =
        document.getElementById('title').value;

    const amount =
        document.getElementById('amount').value;

    const category =
        document.getElementById('category').value;

    const expense_date =
        document.getElementById('date').value;


    // validation
    if (!title || !amount || !expense_date) {

        alert('Please fill all fields');

        return;
    }


    try {

        const response = await fetch(API_URL, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                title,
                amount,
                category,
                expense_date
            })
        });

        const data = await response.json();

        console.log(data);

        // clear form
        document.getElementById('title').value = '';
        document.getElementById('amount').value = '';
        document.getElementById('date').value = '';

        // reload expenses
        fetchExpenses();

    } catch (error) {

        console.log(error);
    }
}



// DELETE EXPENSE
async function deleteExpense(id) {

    try {

        await fetch(`${API_URL}/${id}`, {

            method: 'DELETE'
        });

        fetchExpenses();

    } catch (error) {

        console.log(error);
    }
}