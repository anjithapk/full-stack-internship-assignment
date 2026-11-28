
import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'

function Balance() {
    const { transactions } = useContext(GlobalContext)

    const amounts = transactions.map(transaction => transaction.amount)

    const total = amounts.reduce((acc, amount) => acc + amount, 0)

    return (
        <div className="balance">
            <h4>YOUR BALANCE</h4>
            <h1>₹{total.toFixed(2)}</h1>
        </div>
    )
}

export default Balance
