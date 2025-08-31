#!/usr/bin/env python3
"""
Startup script for Ratebook Automation UI
"""

import os
import sys
from app import app

if __name__ == '__main__':
    # Set default port
    port = int(os.environ.get('PORT', 5000))
    
    # Set default host
    host = os.environ.get('HOST', '0.0.0.0')
    
    # Set debug mode
    debug = os.environ.get('FLASK_DEBUG', 'True').lower() == 'true'
    
    print("🚀 Starting Ratebook Automation UI...")
    print(f"📍 Server will be available at: http://{host}:{port}")
    print(f"🔧 Debug mode: {'ON' if debug else 'OFF'}")
    print("⏹️  Press Ctrl+C to stop the server")
    print("-" * 50)
    
    try:
        app.run(
            host=host,
            port=port,
            debug=debug,
            use_reloader=debug
        )
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)
