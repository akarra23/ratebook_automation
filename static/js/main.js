// Main JavaScript file for Ratebook Automation

// Global variables
let currentUser = null;
let notifications = [];

// Utility functions
const Utils = {
    // Format currency
    formatCurrency: (amount, currency = 'USD') => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    },

    // Format date
    formatDate: (date) => {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    },

    // Show notification
    showNotification: (message, type = 'info', duration = 5000) => {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after duration
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, duration);
        
        // Store notification
        notifications.push(notification);
    },

    // Show loading state
    showLoading: (element) => {
        if (element) {
            element.classList.add('loading');
            element.disabled = true;
        }
    },

    // Hide loading state
    hideLoading: (element) => {
        if (element) {
            element.classList.remove('loading');
            element.disabled = false;
        }
    },

    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Validate email
    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Generate random ID
    generateId: () => {
        return Math.random().toString(36).substr(2, 9);
    }
};

// API functions
const API = {
    // Base URL
    baseURL: window.location.origin,

    // Generic request function
    request: async (endpoint, options = {}) => {
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            },
            credentials: 'same-origin'
        };

        const finalOptions = { ...defaultOptions, ...options };
        
        try {
            const response = await fetch(`${API.baseURL}${endpoint}`, finalOptions);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await response.json();
            }
            
            return await response.text();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    },

    // GET request
    get: (endpoint) => {
        return API.request(endpoint, { method: 'GET' });
    },

    // POST request
    post: (endpoint, data) => {
        return API.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    // PUT request
    put: (endpoint, data) => {
        return API.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    // DELETE request
    delete: (endpoint) => {
        return API.request(endpoint, { method: 'DELETE' });
    }
};

// Chart utilities
const ChartUtils = {
    // Common chart options
    commonOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    font: {
                        size: 12
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(0,0,0,0.1)'
                }
            },
            y: {
                grid: {
                    color: 'rgba(0,0,0,0.1)'
                }
            }
        }
    },

    // Create line chart
    createLineChart: (ctx, data, options = {}) => {
        const defaultOptions = {
            type: 'line',
            data: data,
            options: { ...ChartUtils.commonOptions, ...options }
        };
        
        return new Chart(ctx, defaultOptions);
    },

    // Create bar chart
    createBarChart: (ctx, data, options = {}) => {
        const defaultOptions = {
            type: 'bar',
            data: data,
            options: { ...ChartUtils.commonOptions, ...options }
        };
        
        return new Chart(ctx, defaultOptions);
    },

    // Create doughnut chart
    createDoughnutChart: (ctx, data, options = {}) => {
        const defaultOptions = {
            type: 'doughnut',
            data: data,
            options: { ...ChartUtils.commonOptions, ...options }
        };
        
        return new Chart(ctx, defaultOptions);
    }
};

// Form handling
const FormHandler = {
    // Validate form
    validateForm: (form) => {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
            }
        });
        
        return isValid;
    },

    // Clear form validation
    clearValidation: (form) => {
        const inputs = form.querySelectorAll('.is-invalid');
        inputs.forEach(input => {
            input.classList.remove('is-invalid');
        });
    },

    // Serialize form data
    serializeForm: (form) => {
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        return data;
    },

    // Reset form
    resetForm: (form) => {
        form.reset();
        FormHandler.clearValidation(form);
    }
};

// Local storage utilities
const Storage = {
    // Set item
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
        }
    },

    // Get item
    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Failed to read from localStorage:', error);
            return defaultValue;
        }
    },

    // Remove item
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Failed to remove from localStorage:', error);
        }
    },

    // Clear all
    clear: () => {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Failed to clear localStorage:', error);
        }
    }
};

// Event handlers
const EventHandlers = {
    // Initialize all event handlers
    init: () => {
        // Search functionality
        const searchInputs = document.querySelectorAll('[data-search]');
        searchInputs.forEach(input => {
            input.addEventListener('input', Utils.debounce((e) => {
                const searchTerm = e.target.value.toLowerCase();
                const targetTable = e.target.dataset.search;
                const table = document.querySelector(targetTable);
                
                if (table) {
                    const rows = table.querySelectorAll('tbody tr');
                    rows.forEach(row => {
                        const text = row.textContent.toLowerCase();
                        row.style.display = text.includes(searchTerm) ? '' : 'none';
                    });
                }
            }, 300));
        });

        // Form submission
        const forms = document.querySelectorAll('form[data-ajax]');
        forms.forEach(form => {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                if (!FormHandler.validateForm(form)) {
                    Utils.showNotification('Please fill in all required fields', 'warning');
                    return;
                }
                
                const submitBtn = form.querySelector('button[type="submit"]');
                Utils.showLoading(submitBtn);
                
                try {
                    const formData = FormHandler.serializeForm(form);
                    const response = await API.post(form.action, formData);
                    
                    Utils.showNotification('Form submitted successfully!', 'success');
                    FormHandler.resetForm(form);
                    
                    // Trigger custom event
                    form.dispatchEvent(new CustomEvent('formSubmitted', { detail: response }));
                } catch (error) {
                    Utils.showNotification('Failed to submit form. Please try again.', 'danger');
                } finally {
                    Utils.hideLoading(submitBtn);
                }
            });
        });

        // Modal events
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('hidden.bs.modal', () => {
                const form = modal.querySelector('form');
                if (form) {
                    FormHandler.resetForm(form);
                }
            });
        });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize event handlers
    EventHandlers.init();
    
    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
    
    console.log('Ratebook Automation UI initialized successfully!');
});

// Export for use in other modules
window.RatebookUI = {
    Utils,
    API,
    ChartUtils,
    FormHandler,
    Storage,
    EventHandlers
};
