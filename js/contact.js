// Dynamic Construction - Contact Form Handler
// ===========================================

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
});

// Main form submission handler
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateForm(data)) {
        return false;
    }
    
    // Show loading state
    showLoadingState(e.target);
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        submitFormData(data, e.target);
    }, 1500);
    
    return false;
}

// Form validation function
function validateForm(data) {
    let isValid = true;
    const errors = [];
    
    // Name validation
    if (!data.name || data.name.trim().length < 3) {
        errors.push('Please enter your full name (at least 3 characters)');
        highlightField('name', true);
        isValid = false;
    } else {
        highlightField('name', false);
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
        highlightField('email', true);
        isValid = false;
    } else {
        highlightField('email', false);
    }
    
    // Phone validation (Indian format)
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = data.phone.replace(/\D/g, '').slice(-10);
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
        errors.push('Please enter a valid 10-digit Indian phone number');
        highlightField('phone', true);
        isValid = false;
    } else {
        highlightField('phone', false);
    }
    
    // Service validation
    if (!data.service) {
        errors.push('Please select a service');
        highlightField('service', true);
        isValid = false;
    } else {
        highlightField('service', false);
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Please enter a message (at least 10 characters)');
        highlightField('message', true);
        isValid = false;
    } else {
        highlightField('message', false);
    }
    
    // Show errors if any
    if (!isValid) {
        showNotification(errors.join('<br>'), 'error');
    }
    
    return isValid;
}

// Highlight invalid fields
function highlightField(fieldId, isError) {
    const field = document.getElementById(fieldId);
    if (field) {
        if (isError) {
            field.style.borderColor = '#ef4444';
            field.classList.add('error');
        } else {
            field.style.borderColor = '';
            field.classList.remove('error');
        }
    }
}

// Show loading state on form
function showLoadingState(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    }
}

// Reset loading state
function resetLoadingState(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    }
}

// Submit form data (replace with actual backend API)
function submitFormData(data, form) {
    // Log form data (for development)
    console.log('Form submitted with data:', data);
    
    // In production, you would send this to your backend:
    /*
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            handleSuccessfulSubmission(form);
        } else {
            handleFailedSubmission(form, result.message);
        }
    })
    .catch(error => {
        handleFailedSubmission(form, 'Network error. Please try again.');
    });
    */
    
    // For demo purposes, simulate successful submission
    handleSuccessfulSubmission(form);
}

// Handle successful form submission
function handleSuccessfulSubmission(form) {
    resetLoadingState(form);
    
    // Show success notification
    showNotification(
        'Thank you for contacting us! We will get back to you within 24 hours.',
        'success'
    );
    
    // Reset form
    form.reset();
    
    // Remove any error highlights
    const errorFields = form.querySelectorAll('.error');
    errorFields.forEach(field => {
        field.classList.remove('error');
        field.style.borderColor = '';
    });
    
    // Send thank you email (optional - implement on backend)
    // sendThankYouEmail(data.email);
    
    // Track form submission (Google Analytics, etc.)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
            'event_category': 'Contact',
            'event_label': 'Contact Form'
        });
    }
}

// Handle failed form submission
function handleFailedSubmission(form, errorMessage) {
    resetLoadingState(form);
    
    showNotification(
        errorMessage || 'Something went wrong. Please try again or contact us directly.',
        'error'
    );
}

// Show notification (uses the function from main.js if available)
function showNotification(message, type = 'info') {
    if (typeof window.DynamicConstruction !== 'undefined' && 
        typeof window.DynamicConstruction.showNotification === 'function') {
        window.DynamicConstruction.showNotification(message, type);
    } else {
        // Fallback notification
        alert(message);
    }
}

// Real-time field validation
document.addEventListener('DOMContentLoaded', function() {
    // Add real-time validation to form fields
    const formFields = ['name', 'email', 'phone', 'service', 'message'];
    
    formFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', function() {
                validateSingleField(fieldId, field.value);
            });
            
            // Remove error highlight on input
            field.addEventListener('input', function() {
                if (field.classList.contains('error')) {
                    field.classList.remove('error');
                    field.style.borderColor = '';
                }
            });
        }
    });
});

// Validate single field
function validateSingleField(fieldId, value) {
    let isValid = true;
    let errorMessage = '';
    
    switch(fieldId) {
        case 'name':
            if (!value || value.trim().length < 3) {
                isValid = false;
                errorMessage = 'Name must be at least 3 characters';
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value || !emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email';
            }
            break;
            
        case 'phone':
            const phoneRegex = /^[6-9]\d{9}$/;
            const cleanPhone = value.replace(/\D/g, '').slice(-10);
            if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
                isValid = false;
                errorMessage = 'Please enter a valid 10-digit phone number';
            }
            break;
            
        case 'service':
            if (!value) {
                isValid = false;
                errorMessage = 'Please select a service';
            }
            break;
            
        case 'message':
            if (!value || value.trim().length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters';
            }
            break;
    }
    
    highlightField(fieldId, !isValid);
    
    return isValid;
}

// Phone number formatting
document.addEventListener('DOMContentLoaded', function() {
    const phoneField = document.getElementById('phone');
    if (phoneField) {
        phoneField.addEventListener('input', function(e) {
            // Remove non-digit characters
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 10 digits
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            
            // Format: XXX-XXX-XXXX (optional)
            // if (value.length > 6) {
            //     value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6);
            // } else if (value.length > 3) {
            //     value = value.slice(0, 3) + '-' + value.slice(3);
            // }
            
            e.target.value = value;
        });
    }
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation helper
function isValidPhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    return phoneRegex.test(cleanPhone);
}

// Export functions for use in other scripts
window.ContactFormHandler = {
    validateForm,
    validateSingleField,
    isValidEmail,
    isValidPhone,
    showNotification
};