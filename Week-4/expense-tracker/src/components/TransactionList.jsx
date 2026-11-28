
import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'
import Transaction from './Transaction'

function TransactionList() {
    const { transactions } = useContext(GlobalContext)

    return (
        <div className="transaction-list">
            <h3>History</h3>

            {transactions.length === 0 ? (
                <p className="empty-message">No transactions yet.</p>
            ) : (
                <ul>
                    {transactions.map(transaction => (
                        <Transaction
                            key={transaction.id}
                            transaction={transaction}
                        />
                    ))}
                </ul>
            )}
        </div>
    )
}

export default TransactionList
