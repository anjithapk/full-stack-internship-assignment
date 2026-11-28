
import React, { useState, useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'

function AddTransaction() {
    const [text, setText] = useState('')
    const [amount, setAmount] = useState('')

    const { addTransaction } = useContext(GlobalContext)

    const onSubmit = (e) => {
        e.preventDefault()

        if (!text.trim() || !amount) {
            alert('Please enter both description and amount')
            return
        }

        const newTransaction = {
            id: Date.now(),
            text,
            amount: Number(amount)
        }

        addTransaction(newTransaction)

        setText('')
        setAmount('')
    }

    return (
        <div className="add-transaction">
            <h3>Add New Transaction</h3>

            <form onSubmit={onSubmit}>
                <label>Description</label>
                <input
                    type="text"
                    placeholder="Enter description..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <label>Amount</label>
                <p className="hint">
                    (Negative = expense, Positive = income)
                </p>

                <input
                    type="number"
                    placeholder="Enter amount..."
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <button type="submit">Add Transaction</button>
            </form>
        </div>
    )
}

export default AddTransaction
