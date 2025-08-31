from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
from flask_wtf.csrf import CSRFProtect
import os
from datetime import datetime
import json
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024  # 10MB max file size
csrf = CSRFProtect(app)

# Ensure upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Allowed file extensions
ALLOWED_EXTENSIONS = {'xlsx', 'xls'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Sample data structure for ratebook (empty for now)
sample_rates = {}

@app.route('/')
def index():
    return render_template('index.html', rates=sample_rates)

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html', rates=sample_rates)

@app.route('/api/rates', methods=['GET'])
def get_rates():
    return jsonify(sample_rates)

@app.route('/api/rates', methods=['POST'])
def update_rates():
    try:
        data = request.get_json()
        # Here you would typically save to a database
        # For now, we'll just return success
        return jsonify({'status': 'success', 'message': 'Rates updated successfully'})
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 400

@app.route('/api/upload', methods=['POST'])
def upload_file():
    try:
        # Check if environment is selected
        environment = request.form.get('environment')
        if not environment:
            return jsonify({'status': 'error', 'message': 'Environment is required'}), 400
        
        # Check if file is present
        if 'excelFile' not in request.files:
            return jsonify({'status': 'error', 'message': 'No file selected'}), 400
        
        file = request.files['excelFile']
        if file.filename == '':
            return jsonify({'status': 'error', 'message': 'No file selected'}), 400
        
        # Validate file type
        if not allowed_file(file.filename):
            return jsonify({'status': 'error', 'message': 'Invalid file type. Only Excel files (.xlsx, .xls) are allowed'}), 400
        
        # Secure filename and save file
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        safe_filename = f"{environment}_{timestamp}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], safe_filename)
        file.save(filepath)
        
        # Log the upload
        upload_log = {
            'timestamp': datetime.now().isoformat(),
            'environment': environment,
            'filename': filename,
            'saved_as': safe_filename,
            'filepath': filepath,
            'file_size': os.path.getsize(filepath)
        }
        
        # Here you would typically:
        # 1. Process the Excel file
        # 2. Extract ratebook data
        # 3. Validate the data
        # 4. Store in database
        # 5. Trigger automation processes
        
        return jsonify({
            'status': 'success',
            'message': f'File uploaded successfully to {environment} environment',
            'data': upload_log
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': f'Upload failed: {str(e)}'}), 500

@app.route('/deployments')
def deployments():
    return render_template('deployments.html')

@app.route('/settings')
def settings():
    return render_template('settings.html')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)
