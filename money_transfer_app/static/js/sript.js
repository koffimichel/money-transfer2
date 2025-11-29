class MoneyTransferApp {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Calculate button
        document.getElementById('calculate-btn').addEventListener('click', () => {
            this.calculateTransfer();
        });

        // Enter key in amount field
        document.getElementById('amount').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.calculateTransfer();
            }
        });

        // Action buttons
        document.getElementById('proceed-btn').addEventListener('click', () => {
            this.proceedPayment();
        });

        document.getElementById('cancel-btn').addEventListener('click', () => {
            this.cancelTransfer();
        });
    }

    async calculateTransfer() {
        const amountInput = document.getElementById('amount');
        const amount = parseFloat(amountInput.value);

        // Validation
        if (!amount || amount <= 0) {
            this.showToast('Please enter a valid positive amount', 'error');
            amountInput.focus();
            return;
        }

        // Show loading
        this.showLoading(true);

        try {
            const response = await fetch('/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount: amount })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error);
            }

            this.displayResults(data);
            this.showToast('Transfer calculated successfully!', 'success');

        } catch (error) {
            this.showToast(error.message, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    displayResults(data) {
        // Update result values
        document.getElementById('fee-amount').textContent = `$${data.fee_amount}`;
        document.getElementById('total-amount').textContent = `$${data.amount_plus_fees}`;
        document.getElementById('receiving-amount').textContent = `${data.receiving_amount} CFA`;

        // Show results section
        document.getElementById('results-section').classList.remove('hidden');
        
        // Smooth scroll to results
        document.getElementById('results-section').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }

    async proceedPayment() {
        try {
            const response = await fetch('/proceed', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const data = await response.json();

            if (data.success) {
                this.showToast('Payment processed successfully! Your family will receive the money shortly.', 'success');
                this.resetForm();
            }

        } catch (error) {
            this.showToast('Error processing payment. Please try again.', 'error');
        }
    }

    cancelTransfer() {
        this.showToast('Transfer cancelled. See you next time!', 'info');
        this.resetForm();
    }

    resetForm() {
        // Clear input
        document.getElementById('amount').value = '';
        
        // Hide results
        document.getElementById('results-section').classList.add('hidden');
        
        // Focus on amount input
        document.getElementById('amount').focus();
    }

    showLoading(show) {
        const loadingElement = document.getElementById('loading');
        const calculateBtn = document.getElementById('calculate-btn');
        
        if (show) {
            loadingElement.classList.remove('hidden');
            calculateBtn.disabled = true;
            calculateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';
        } else {
            loadingElement.classList.add('hidden');
            calculateBtn.disabled = false;
            calculateBtn.innerHTML = '<i class="fas fa-calculator"></i> Calculate Transfer';
        }
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.remove('hidden');

        // Auto hide after 5 seconds
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 5000);
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MoneyTransferApp();
});