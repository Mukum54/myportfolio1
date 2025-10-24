
from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import ContactForm
from .models import ContactMessage

def home(request):
    """Home page view"""
    context = {
        'social_links': {
            'github': 'https://github.com/mukum54',
            'linkedin': 'https://linkedin.com/in/mukumdieudonne',
            'facebook': 'https://facebook.com/yourusername',
        },
        'featured_services': [
            {
                'title': 'Frontend Development',
                'icon': 'fas fa-code',
                'description': 'Modern, responsive web applications using React, Vue.js, and cutting-edge technologies',
                'color': '#ff6300',
                'features': ['React.js', 'Vue.js', 'JavaScript', 'Responsive Design']
            },
            {
                'title': 'UI/UX Design',
                'icon': 'fas fa-palette',
                'description': 'User-centered designs that combine aesthetics with functionality using Figma',
                'color': '#667eea',
                'features': ['Figma', 'User Research', 'Wireframing', 'Prototyping']
            },
            {
                'title': 'Backend Development',
                'icon': 'fas fa-server',
                'description': 'Robust server-side solutions with Django, Python, and database design',
                'color': '#764ba2',
                'features': ['Django/Python', 'REST APIs', 'Database Design', 'Authentication']
            }
        ]
    }
    return render(request, 'portfolio/home.html', context)
def about(request):
    """About page view"""
    context = {
        'personal_info': {
            'name': 'MUKUM DIEUDONNE',
            'title': 'CyberWeb UI/UX Designer & Full-Stack Developer',
            'location': 'Yaounde, Cameroon',
            'email': 'mukumdieudonne@gmail.com',
            'phone': '+237 654492653',
            'freelance': 'Available',
            'experience': '5+ Years',
        },
        'skills': [
            {'name': 'Frontend Development', 'percentage': 95, 'color': '#ff6300', 'icon': 'fas fa-code'},
            {'name': 'UI/UX Design', 'percentage': 90, 'color': '#667eea', 'icon': 'fas fa-palette'},
            {'name': 'Backend Development', 'percentage': 85, 'color': '#764ba2', 'icon': 'fas fa-server'},
            {'name': 'React.js', 'percentage': 92, 'color': '#61dafb', 'icon': 'fab fa-react'},
            {'name': 'Django/Python', 'percentage': 88, 'color': '#3776ab', 'icon': 'fab fa-python'},
            {'name': 'Figma', 'percentage': 94, 'color': '#f24e1e', 'icon': 'fab fa-figma'},
        ],
        'experience': [
            {
                'title': 'Senior Full-Stack Developer',
                'company': 'Tech Solutions Inc.',
                'period': '2022 - Present',
                'description': 'Leading development of web applications using React and Django. Mentoring junior developers and implementing best practices.',
                'achievements': ['Led 3 major projects', 'Improved performance by 40%', 'Mentored 5 junior developers'],
                'type': 'work'
            },
            {
                'title': 'UI/UX Designer',
                'company': 'Creative Agency',
                'period': '2020 - 2022',
                'description': 'Designed user interfaces and experiences for various clients across different industries.',
                'achievements': ['Designed 50+ interfaces', 'Increased user satisfaction by 35%', 'Won 2 design awards'],
                'type': 'work'
            },
            {
                'title': 'Computer Science Degree',
                'company': 'University of Technology',
                'period': '2016 - 2020',
                'description': 'Bachelor of Science in Computer Science with focus on Human-Computer Interaction.',
                'achievements': ['Graduated with honors', 'Lead design team projects', 'Published 2 research papers'],
                'type': 'education'
            }
        ],
        'fun_facts': [
            {'number': '50+', 'text': 'Projects Completed', 'icon': 'fas fa-rocket'},
            {'number': '25+', 'text': 'Happy Clients', 'icon': 'fas fa-smile'},
            {'number': '3', 'text': 'Years Experience', 'icon': 'fas fa-award'},
            {'number': '99%', 'text': 'Client Satisfaction', 'icon': 'fas fa-heart'},
        ],
        'social_links': {
            'github': 'https://github.com/Mukum54',
            'linkedin': 'https://linkedin.com/in/mukum-dieudonne',
            'facebook': 'https://facebook.com/mukumdieudonne',
        }
    }
    return render(request, 'portfolio/about.html', context)

def services(request):
    """Services page view"""
    services_list = [
        {
            'title': 'Frontend Development',
            'icon': 'fas fa-code',
            'description': 'Modern, responsive web applications using cutting-edge technologies',
            'features': ['React.js', 'Vue.js', 'HTML5/CSS3', 'JavaScript ES6+', 'Responsive Design', 'PWA'],
            'color': '#ff6300',
            'delay': '0.1s'
        },
        {
            'title': 'UI/UX Design',
            'icon': 'fas fa-palette',
            'description': 'User-centered designs that combine aesthetics with functionality',
            'features': ['Figma Prototyping', 'User Research', 'Wireframing', 'Interaction Design', 'Design Systems', 'Usability Testing'],
            'color': '#667eea',
            'delay': '0.2s'
        },
        {
            'title': 'Backend Development',
            'icon': 'fas fa-server',
            'description': 'Robust server-side solutions with Django and modern frameworks',
            'features': ['Django/Python', 'REST APIs', 'Database Design', 'Authentication', 'API Integration', 'Performance Optimization'],
            'color': '#764ba2',
            'delay': '0.3s'
        },
        {
            'title': 'Mobile Development',
            'icon': 'fas fa-mobile-alt',
            'description': 'Cross-platform mobile applications with native-like performance',
            'features': ['React Native', 'Flutter', 'iOS/Android', 'App Store Deployment', 'Push Notifications', 'Offline Functionality'],
            'color': '#f093fb',
            'delay': '0.4s'
        },
        {
            'title': 'DevOps & Deployment',
            'icon': 'fas fa-cloud',
            'description': 'Seamless deployment and infrastructure management',
            'features': ['AWS/Azure', 'Docker', 'CI/CD Pipelines', 'Server Management', 'Performance Monitoring', 'Security'],
            'color': '#4facfe',
            'delay': '0.5s'
        },
        {
            'title': 'E-Commerce Solutions',
            'icon': 'fas fa-shopping-cart',
            'description': 'Complete online store development and payment integration',
            'features': ['WooCommerce', 'Shopify', 'Payment Gateways', 'Inventory Management', 'Analytics', 'SEO Optimization'],
            'color': '#43e97b',
            'delay': '0.6s'
        }
    ]
    return render(request, 'portfolio/services.html', {'services': services_list})

def contact(request):
    """Contact page view with enhanced form handling"""
    contact_info = {
        'phone': '+237 654492653',
        'email': 'mukumdieudonne@gmail.com',
        'location': 'Yaounde, Cameroon',
        'working_hours': 'Mon - Fri: 9:00 AM - 6:00 PM',
        'response_time': 'Within 24 hours'
    }
    
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            # Save the message
            contact_message = form.save()
            
            # You can add email functionality here later
            # send_contact_email(contact_message)
            
            messages.success(
                request, 
                '🎉 Thank you for your message! I\'ll get back to you within 24 hours.'
            )
            return redirect('contact')
        else:
            messages.error(
                request,
                '⚠️ Please correct the errors below and try again.'
            )
    else:
        form = ContactForm()
    
    return render(request, 'portfolio/contact.html', {
        'form': form,
        'contact_info': contact_info
    })