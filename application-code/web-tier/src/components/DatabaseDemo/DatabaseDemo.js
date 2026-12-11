
import React, { Component } from 'react';
import './DatabaseDemo.css';

class DatabaseDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {
            transactions: [],
            text_amt: '',
            text_desc: '',
            error: '',
            message: '',
            loading: false
        };

        this.handleTextChange = this.handleTextChange.bind(this);
        this.handleButtonClick = this.handleButtonClick.bind(this);
        this.handleButtonClickDel = this.handleButtonClickDel.bind(this);
    }

    componentDidMount() {
        this.populateData();
    }

    async populateData() {
        try {
            const response = await fetch('/api/transaction');

            if (!response.ok) {
                throw new Error('Unable to load transactions.');
            }

            const data = await response.json();

            this.setState({
                transactions: data.result || [],
                error: ''
            });
        } catch (err) {
            this.setState({ error: err.message });
            console.error('Error loading transactions:', err);
        }
    }

    async handleButtonClick() {
        const { text_amt, text_desc } = this.state;

        if (text_amt.trim() === '' || text_desc.trim() === '') {
            this.setState({
                error: 'Please enter both amount and description.'
            });
            return;
        }

        const amount = Number(text_amt);

        if (!Number.isFinite(amount) || amount <= 0) {
            this.setState({
                error: 'Please enter a valid amount greater than zero.'
            });
            return;
        }

        this.setState({ loading: true, error: '', message: '' });

        try {
            const response = await fetch('/api/transaction', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount,
                    desc: text_desc.trim()
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Could not add transaction.');
            }

            this.setState({
                text_amt: '',
                text_desc: '',
                message: 'Transaction added successfully.'
            });

            await this.populateData();
        } catch (err) {
            this.setState({ error: err.message });
        } finally {
            this.setState({ loading: false });
        }
    }

    async handleButtonClickDel() {
        if (!window.confirm('Are you sure you want to delete all transactions?')) {
            return;
        }

        this.setState({ loading: true, error: '', message: '' });

        try {
            const response = await fetch('/api/transaction', {
                method: 'DELETE'
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Could not delete transactions.');
            }

            this.setState({
                transactions: [],
                text_amt: '',
                text_desc: '',
                message: 'All transactions deleted successfully.'
            });
        } catch (err) {
            this.setState({ error: err.message });
        } finally {
            this.setState({ loading: false });
        }
    }

    handleTextChange(e) {
        this.setState({
            [e.target.name]: e.target.value,
            error: '',
            message: ''
        });
    }

    renderTableData() {
        return this.state.transactions.map((transaction) => (
            <tr key={transaction.id}>
                <td>{transaction.id}</td>
                <td>{transaction.amount}</td>
                <td>{transaction.description}</td>
            </tr>
        ));
    }

    render() {
        const { transactions, text_amt, text_desc, error, message, loading } = this.state;

        return (
            <div>
                <h1 id="title" style={{ paddingRight: '1em' }}>
                    Aurora Database Demo Page
                </h1>

                <input
                    style={{ float: 'right', marginBottom: '1em' }}
                    type="button"
                    value="DEL ALL"
                    onClick={this.handleButtonClickDel}
                    disabled={loading || transactions.length === 0}
                />

                {error && <p style={{ color: 'red' }}>{error}</p>}
                {message && <p style={{ color: 'green' }}>{message}</p>}

                <table id="transactions">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>AMOUNT</th>
                            <th>DESCRIPTION</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>
                                <input
                                    type="button"
                                    value={loading ? 'WAIT' : 'ADD'}
                                    onClick={this.handleButtonClick}
                                    disabled={loading}
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    name="text_amt"
                                    value={text_amt}
                                    onChange={this.handleTextChange}
                                    placeholder="Amount"
                                    min="0.01"
                                    step="0.01"
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    name="text_desc"
                                    value={text_desc}
                                    onChange={this.handleTextChange}
                                    placeholder="Description"
                                />
                            </td>
                        </tr>

                        {this.renderTableData()}
                    </tbody>
                </table>
            </div>
        );
    }
}

export default DatabaseDemo;
