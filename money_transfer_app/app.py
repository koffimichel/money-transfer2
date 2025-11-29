from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__)
app.config.from_pyfile('config.py')

# Constants
SENDING_FEES = 0.02
EXCHANGE_RATE = 655

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    try:
        data = request.get_json()
        user_amount = float(data['amount'])
        
        if user_amount <= 0:
            return jsonify({'error': 'Please enter a positive amount'}), 400
        
        # Calculations
        fee_amount = SENDING_FEES * user_amount
        amount_plus_fees = user_amount + fee_amount
        receiving_amount = EXCHANGE_RATE * user_amount
        
        return jsonify({
            'success': True,
            'fee_amount': round(fee_amount, 2),
            'amount_plus_fees': round(amount_plus_fees, 2),
            'receiving_amount': f"{receiving_amount:,}",
            'exchange_rate': EXCHANGE_RATE,
            'sending_fees_percent': SENDING_FEES * 100
        })
        
    except (ValueError, KeyError):
        return jsonify({'error': 'Please enter a valid number'}), 400

@app.route('/proceed', methods=['POST'])
def proceed():
    return jsonify({'success': True, 'message': 'Payment processed successfully!'})

if __name__ == '__main__':
    app.run(debug=True)