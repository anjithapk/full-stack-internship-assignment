
import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'

function IncomeExpenses() {
    const { transactions } = useContext(GlobalContext)

    const amounts = transactions.map(transaction => transaction.amount)

    const income = amounts
        .filter(amount => amount > 0)
        .reduce((acc, amount) => acc + amount, 0)

    const expenses = amounts
        .filter(amount => amount < 0)
        .reduce((acc, amount) => acc + amount, 0) * -1

    return (
        <div className="income-expenses">
            <div>
                <h4>INCOME</h4>
                <p className="money plus">+₹{income.toFixed(2)}</p>
            </div>

            <div>
                <h4>EXPENSES</h4>
                <p className="money minus">-₹{expenses.toFixed(2)}</p>
            </div>
        </div>
    )
}

export default IncomeExpenses
