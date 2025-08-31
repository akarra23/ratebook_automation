#!/usr/bin/env python3
"""
Test script to verify the Ratebook Automation UI setup
"""

import os
import sys
import requests
import time

def test_flask_app():
    """Test if the Flask app is running and responding"""
    print("🧪 Testing Ratebook Automation UI Setup...")
    print("=" * 50)
    
    # Check if required files exist
    required_files = [
        'app.py',
        'requirements.txt',
        'templates/index.html',
        'templates/dashboard.html',
        'templates/automation.html',
        'templates/settings.html',
        'static/css/style.css',
        'static/js/main.js'
    ]
    
    print("📁 Checking required files...")
    for file_path in required_files:
        if os.path.exists(file_path):
            print(f"   ✅ {file_path}")
        else:
            print(f"   ❌ {file_path} - MISSING!")
            return False
    
    # Check if uploads directory exists
    if not os.path.exists('uploads'):
        print("   ⚠️  uploads/ directory - Will be created on first run")
    else:
        print("   ✅ uploads/ directory")
    
    print("\n📦 Checking Python dependencies...")
    try:
        import flask
        print(f"   ✅ Flask {flask.__version__}")
    except ImportError:
        print("   ❌ Flask not installed")
        return False
    
    try:
        import werkzeug
        print(f"   ✅ Werkzeug {werkzeug.__version__}")
    except ImportError:
        print("   ❌ Werkzeug not installed")
        return False
    
    print("\n🚀 Testing Flask application...")
    try:
        # Import the app
        from app import app
        
        # Test basic functionality
        with app.test_client() as client:
            # Test home page
            response = client.get('/')
            if response.status_code == 200:
                print("   ✅ Home page (/) - OK")
            else:
                print(f"   ❌ Home page (/) - Status: {response.status_code}")
                return False
            
            # Test dashboard page
            response = client.get('/dashboard')
            if response.status_code == 200:
                print("   ✅ Dashboard page (/dashboard) - OK")
            else:
                print(f"   ❌ Dashboard page (/dashboard) - Status: {response.status_code}")
                return False
            
            # Test automation page
            response = client.get('/automation')
            if response.status_code == 200:
                print("   ✅ Automation page (/automation) - OK")
            else:
                print(f"   ❌ Automation page (/automation) - Status: {response.status_code}")
                return False
            
            # Test settings page
            response = client.get('/settings')
            if response.status_code == 200:
                print("   ✅ Settings page (/settings) - OK")
            else:
                print(f"   ❌ Settings page (/settings) - Status: {response.status_code}")
                return False
            
            # Test API endpoint
            response = client.get('/api/rates')
            if response.status_code == 200:
                print("   ✅ API endpoint (/api/rates) - OK")
            else:
                print(f"   ❌ API endpoint (/api/rates) - Status: {response.status_code}")
                return False
        
        print("\n🎉 All tests passed! The application is ready to run.")
        print("\n📋 To start the application:")
        print("   python app.py")
        print("   or")
        print("   python run.py")
        print("\n🌐 Then open your browser to: http://localhost:5000")
        
        return True
        
    except Exception as e:
        print(f"   ❌ Flask app test failed: {e}")
        return False

def main():
    """Main test function"""
    if test_flask_app():
        print("\n✅ Setup verification completed successfully!")
        sys.exit(0)
    else:
        print("\n❌ Setup verification failed!")
        print("Please check the errors above and fix them before running the application.")
        sys.exit(1)

if __name__ == '__main__':
    main()
