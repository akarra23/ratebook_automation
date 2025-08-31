# Ratebook Automation UI

A modern, responsive web-based UI for automating ratebook deployments across multiple environments. Built with Flask and Bootstrap 5.

## Features

- 🏠 **Home Page**: Upload form for ratebook files with environment selection
- 📊 **Dashboard**: Deployment metrics and tracking
- 🚀 **Deployments**: Comprehensive deployment management and monitoring
- ⚙️ **Settings**: Configuration and integration options
- 📱 **Responsive Design**: Mobile-first approach with modern UI/UX
- 🎨 **Modern Styling**: Clean, professional design with smooth animations

## Tech Stack

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5.3
- **Charts**: Chart.js
- **Icons**: Font Awesome 6
- **Styling**: Custom CSS with CSS Variables and animations

## Installation

1. **Clone the repository**
   ```bash
   cd /Users/anilkumarkarra/ratebook/ratebook_automation
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open your browser**
   Navigate to `http://localhost:5001`

## Project Structure

```
ratebook_automation/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # Project documentation
├── templates/            # HTML templates
│   ├── base.html        # Base template with navigation
│   ├── index.html       # Home page with upload form
│   ├── dashboard.html   # Dashboard with deployment metrics
│   ├── deployments.html # Deployment management
│   └── settings.html    # Settings and configuration
└── static/              # Static assets
    ├── css/
    │   └── style.css    # Custom CSS styles
    └── js/
        └── main.js      # Main JavaScript functionality
```

## Pages Overview

### 🏠 Home Page (`/`)
- Upload form for ratebook Excel files
- Environment selection (INT, QA, INT2, QA2)
- Feature highlights focused on deployment automation

### 📊 Dashboard (`/dashboard`)
- Deployment metrics and statistics
- Environment status monitoring
- Recent deployments tracking

### 🚀 Deployments (`/deployments`)
- Comprehensive deployment management
- Environment health monitoring
- Deployment history and rollback capabilities

### ⚙️ Settings (`/settings`)
- General application settings
- Notification preferences
- Environment configuration
- Third-party integrations
- Security and privacy settings

## API Endpoints

- `GET /` - Home page
- `GET /dashboard` - Dashboard page
- `GET /deployments` - Deployments page
- `GET /settings` - Settings page
- `GET /api/rates` - Get all rates
- `POST /api/rates` - Update rates
- `POST /api/upload` - Upload ratebook files

## Customization

### Styling
The UI uses CSS variables for easy customization. Main colors and styles can be modified in `static/css/style.css`:

```css
:root {
    --primary-color: #0d6efd;
    --secondary-color: #6c757d;
    --success-color: #198754;
    --warning-color: #ffc107;
    --danger-color: #dc3545;
}
```

### JavaScript
The main JavaScript file (`static/js/main.js`) provides:
- Utility functions for formatting and validation
- API wrapper for backend communication
- Chart utilities for data visualization
- Form handling and validation
- Local storage management

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development

### Adding New Pages
1. Create a new template in `templates/`
2. Extend `base.html`
3. Add route in `app.py`
4. Update navigation in `base.html`

### Adding New Features
1. Implement backend logic in `app.py`
2. Create frontend components in templates
3. Add JavaScript functionality in `main.js`
4. Style with CSS in `style.css`

## Deployment

### Production Setup
1. Set environment variables:
   ```bash
   export SECRET_KEY="your-secret-key-here"
   export FLASK_ENV=production
   ```

2. Use a production WSGI server:
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5001 app:app
   ```

### Docker (Optional)
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5001
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5001", "app:app"]
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ for automated ratebook deployment**
