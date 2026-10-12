export const portfolioData = {
  personal: {
    name: "Preethi JP",
    badge: "Open to Work",
    statusText: "Actively interviewing for React, Frontend & Full-Stack Roles",
    title: "Frontend Developer & React Specialist",
    subtitles: [
      "React.js & Redux Developer",
      "Frontend Engineer (1.6+ YOE)",
      "Full-Stack Web Developer",
      "Python, Flask & MySQL Specialist"
    ],
    location: "Nagercoil, Kanyakumari Dist, India",
    relocation: "Open to Remote & Hybrid & Relocation",
    email: "preethipriti01@gmail.com", // user placeholder from resume
    displayEmail: "preethipriti01@gmail.com", // professional alias, easy to change
    phone: "+91 6381282640", // placeholder
    linkedin: "https://www.linkedin.com/in/preethi-jp/",
    github: "https://github.com/preethi-jp", // standard professional url
    experienceYears: "1.6+",
    projectsCompleted: "8+",
    skillsCount: "16+",
    summary: `Frontend Developer with 1.6+ years of professional experience engineering responsive, high-performance web applications using React.js, JavaScript, Redux, and modern CSS/SCSS. Adept at building end-to-end full-stack solutions with Python, Flask, Node.js, and MySQL. Proven track record delivering complex business modules including inventory systems, barcode generators, loan processing engines, and payroll tracking with clean architecture and seamless API integration.`
  },

  rolesTargeted: [
    {
      id: "react",
      name: "React Developer",
      highlight: "Specialized in React.js, Redux Toolkit, Custom Hooks, Component Reusability & Virtual DOM optimization.",
      keyStrengths: ["React 18+", "Redux / State Management", "Custom Hooks", "Clean Architecture", "SPA Performance"]
    },
    {
      id: "frontend",
      name: "Frontend Developer",
      highlight: "Crafting pixel-perfect, accessible, and responsive user interfaces with Tailwind CSS, SCSS, and modern JavaScript.",
      keyStrengths: ["Modern JavaScript (ES6+)", "Tailwind CSS & SCSS", "Responsive Design", "Cross-Browser Compatibility", "UI/UX Fidelity"]
    },
    {
      id: "fullstack",
      name: "Full Stack Developer",
      highlight: "Bridging frontend elegance with Python Flask, Node.js, and RESTful API architecture.",
      keyStrengths: ["Flask & Node.js", "RESTful API Design", "JWT Authentication", "Gemini AI Integration", "End-to-End Delivery"]
    },
    {
      id: "database",
      name: "Database & Backend",
      highlight: "Designing normalized relational schemas in MySQL and document stores in MongoDB with optimized query execution.",
      keyStrengths: ["MySQL & MongoDB", "SQLAlchemy ORM", "Schema Normalization", "Indexed Queries", "Data Integrity"]
    }
  ],

  experience: [
    {
      role: "Frontend Developer | React Developer",
      company: "Althi Solutions",
      period: "Feb 2025 - Present",
      location: "Onsite / Hybrid",
      type: "Full-Time",
      description: "Driving frontend engineering for enterprise business management systems, architecting modular React.js applications with Redux, dynamic data visualization, and real-time state synchronization.",
      achievements: [
        "Architected and maintained responsive single-page web applications using React.js, Redux, CSS, and SCSS for scalable enterprise business systems.",
        "Engineered mission-critical frontend modules including real-time inventory management, dynamic barcode generation, automated payroll processing, and attendance tracking.",
        "Created reusable UI component libraries focusing on fast load times, accessibility, and high usability across desktop and mobile form factors.",
        "Integrated complex RESTful APIs with optimistic updates and robust error boundaries, ensuring real-time data accuracy across all modules.",
        "Collaborated with cross-functional agile teams using Git for version control, conducting active code reviews, debugging, and continuous feature enhancements."
      ],
      technologies: ["React.js", "Redux", "JavaScript (ES6+)", "SCSS", "CSS3", "Barcode Generation", "REST APIs", "Git", "State Management"]
    }
  ],

  projects: [
    {
      id: "easy-finance",
      title: "Easy Finance - DSA Loan Application",
      category: "Full Stack",
      featured: true,
      tagline: "End-to-End Digital Loan Management & Banker Portal with Gemini AI & MySQL",
      summary: "A comprehensive loan application and tracking portal built for borrowers, DSA agents, and bank managers. Streamlines loan eligibility calculations, KYC document uploads, and live workflow approvals.",
      metrics: "Reduced loan processing turnaround by 45% with automated status pipelines and email alerts.",
      details: [
        "Built responsive client and banker portals using React.js, Redux for state handling, and custom validation hooks.",
        "Developed secure Python Flask REST APIs for loan verification, EMI computation, and role-based permissions.",
        "Integrated MySQL relational database with SQLAlchemy ORM to manage customer profiles, loan statuses, and transaction logs.",
        "Embedded JWT authentication for role segregation (Borrower vs Banker vs DSA) and EmailJS for automated approval alerts.",
        "Incorporated Google Gemini AI for smart loan document query assistance and instant applicant eligibility scoring."
      ],
      technologies: ["React.js", "Redux", "Python", "Flask", "MySQL", "Gemini AI", "EmailJS", "JWT Auth", "SQLAlchemy", "Bootstrap"],
      githubUrl: "https://github.com/preethi-jp/easy-finance-dsa",
      demoUrl: "https://easy-finance-demo.web.app",
      roleType: ["fullstack", "react", "database", "frontend"]
    },
    {
      id: "althi-erp",
      title: "Enterprise ERP: Inventory & Barcode Suite",
      category: "Frontend / React",
      featured: true,
      tagline: "High-Volume Inventory Control, Real-Time Barcoding & Payroll Engine",
      summary: "Production-grade enterprise modules developed for Althi Solutions to digitize physical warehouse inventory, generate dynamic printable barcodes, and streamline monthly staff payroll & attendance.",
      metrics: "Eliminated manual stock-counting delays by 60% with instant SVG barcode generation and automated ledger updates.",
      details: [
        "Implemented high-performance tabular datasets with pagination, live filtering, and instantaneous search indexing.",
        "Designed customizable barcode generator supporting Code128 and QR standards with bulk print formatting.",
        "Constructed a multi-tier payroll calculation module that handles overtime, statutory deductions, and payslip exports.",
        "Structured global application state using Redux Toolkit to prevent unnecessary component re-renders on rapid data feeds."
      ],
      technologies: ["React.js", "Redux Toolkit", "SCSS", "HTML5 Canvas", "REST APIs", "Barcode APIs", "JavaScript"],
      githubUrl: "https://github.com/preethi-jp/althi-inventory-erp",
      demoUrl: "https://althi-erp-demo.web.app",
      roleType: ["react", "frontend"]
    },
    {
      id: "db-analytics",
      title: "Relational Analytics & Query Console",
      category: "Database & Full Stack",
      featured: false,
      tagline: "Interactive SQL Query Optimizer & Real-time Database Health Dashboard",
      summary: "A developer tool designed to visually monitor MySQL and MongoDB connection pools, test relational joins, and analyze execution query plans for high-traffic endpoints.",
      metrics: "Sub-50ms query response times achieved via strategic index placement and connection pooling.",
      details: [
        "Built a schema visualizer displaying primary-foreign key relationships across normalized database tables.",
        "Engineered query benchmarking playground to compare indexed vs non-indexed MySQL query execution times.",
        "Integrated Node.js / Flask middleware with connection pooling to safely handle concurrent transactions."
      ],
      technologies: ["MySQL", "MongoDB", "Node.js", "Python Flask", "React.js", "Tailwind CSS", "Chart.js"],
      githubUrl: "https://github.com/preethi-jp/sql-query-analytics",
      demoUrl: "https://db-analytics-preview.web.app",
      roleType: ["database", "fullstack"]
    }
  ],

  codeSnippets: {
    react: {
      title: "React Custom Hook: Loan Calculator & State Engine",
      language: "javascript",
      filename: "useLoanEngine.js",
      description: "Production-ready custom hook demonstrating memoization, clean math logic, and optimistic state handling.",
      code: `import { useState, useMemo, useCallback } from 'react';

/**
 * Custom hook to compute EMI, total interest, and amortization schedule.
 * Optimized with useMemo to prevent recalculations on unrelated state updates.
 */
export const useLoanEngine = (initialAmount = 500000, initialTenureMonths = 24) => {
  const [principal, setPrincipal] = useState(initialAmount);
  const [interestRate, setInterestRate] = useState(10.5); // 10.5% per annum
  const [tenureMonths, setTenureMonths] = useState(initialTenureMonths);

  // EMI Calculation: [P x R x (1+R)^N]/[(1+R)^N-1]
  const calculation = useMemo(() => {
    if (principal <= 0 || interestRate <= 0 || tenureMonths <= 0) {
      return { emi: 0, totalPayment: 0, totalInterest: 0 };
    }

    const monthlyRate = interestRate / (12 * 100);
    const compound = Math.pow(1 + monthlyRate, tenureMonths);
    const emi = Math.round((principal * monthlyRate * compound) / (compound - 1));
    const totalPayment = emi * tenureMonths;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalPayment,
      totalInterest,
      interestRatio: Math.round((totalInterest / totalPayment) * 100)
    };
  }, [principal, interestRate, tenureMonths]);

  const updatePrincipal = useCallback((amount) => {
    setPrincipal(Math.max(10000, Number(amount)));
  }, []);

  return {
    principal,
    interestRate,
    tenureMonths,
    calculation,
    setPrincipal: updatePrincipal,
    setInterestRate,
    setTenureMonths
  };
};`
    },
    backend: {
      title: "Flask REST API: Loan Application Dispatcher with JWT",
      language: "python",
      filename: "loan_controller.py",
      description: "Secure REST endpoint handling application validation, database transaction, and EmailJS notification.",
      code: `from flask import Blueprint, request, jsonify
from functools import wraps
import jwt
from models import db, LoanApplication, Customer
from datetime import datetime
import os

loans_bp = Blueprint('loans', __name__)
JWT_SECRET = os.getenv('JWT_SECRET_KEY', 'secure_preethi_token_key')

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token or not token.startswith("Bearer "):
            return jsonify({'error': 'Unauthorized: Token missing'}), 401
        try:
            raw_token = token.split(" ")[1]
            data = jwt.decode(raw_token, JWT_SECRET, algorithms=["HS256"])
            current_user = Customer.query.get(data['user_id'])
        except Exception as e:
            return jsonify({'error': 'Invalid or expired token', 'detail': str(e)}), 401
        return f(current_user, *args, **kwargs)
    return decorated

@loans_bp.route('/api/loans/apply', methods=['POST'])
@token_required
def apply_loan(current_user):
    payload = request.get_json()
    amount = payload.get('amount')
    loan_type = payload.get('loan_type', 'PERSONAL')
    
    if not amount or float(amount) < 10000:
        return jsonify({'success': False, 'message': 'Minimum loan amount is 10,000 INR'}), 400

    try:
        new_application = LoanApplication(
            customer_id=current_user.id,
            amount=amount,
            loan_type=loan_type,
            status='PENDING_REVIEW',
            created_at=datetime.utcnow()
        )
        db.session.add(new_application)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'application_id': new_application.id,
            'message': 'Application registered successfully. Banker review underway.'
        }), 201
    except Exception as err:
        db.session.rollback()
        return jsonify({'success': False, 'error': 'Database transaction failed'}), 500`
    },
    database: {
      title: "MySQL Normalized Schema & High-Speed Query",
      language: "sql",
      filename: "loans_schema.sql",
      description: "Indexed relational schema with foreign key constraints, status indexes, and aggregated analytics query.",
      code: `-- Normalized MySQL Schema for Digital Loan Management
CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_customer_email (email)
) ENGINE=InnoDB;

CREATE TABLE loan_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    interest_rate DECIMAL(4, 2) DEFAULT 10.50,
    tenure_months INT NOT NULL,
    status ENUM('PENDING_REVIEW', 'APPROVED', 'DISBURSED', 'REJECTED') DEFAULT 'PENDING_REVIEW',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_loan_customer 
        FOREIGN KEY (customer_id) REFERENCES customers(id) 
        ON DELETE CASCADE,
    INDEX idx_status_submitted (status, submitted_at)
) ENGINE=InnoDB;

-- High-performance aggregated analytical query for banker dashboard:
SELECT 
    l.status,
    COUNT(l.id) AS total_applications,
    SUM(l.amount) AS total_requested_capital,
    ROUND(AVG(l.amount), 2) AS average_ticket_size
FROM loan_applications l
WHERE l.submitted_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY l.status
ORDER BY total_requested_capital DESC;`
    }
  },

  skills: {
    frontend: [
      { name: "React.js", level: 90, note: "Hooks, Context, Virtual DOM, Component Architecture" },
      { name: "Redux & Redux Toolkit", level: 85, note: "Global State, Slices, Async Thunks" },
      { name: "JavaScript (ES6+)", level: 88, note: "Closures, Promises, Async/Await, Array Methods" },
      { name: "HTML5 & Semantic Web", level: 95, note: "Accessibility (a11y), SEO-friendly structure" },
      { name: "CSS3 & SCSS", level: 90, note: "Flexbox, Grid, Mixins, Responsive layouts" },
      { name: "Tailwind CSS", level: 88, note: "Utility-first, Custom Themes, Responsive" },
      { name: "Bootstrap", level: 85, note: "Rapid grid prototyping & components" }
    ],
    backend: [
      { name: "Python", level: 80, note: "Scripting, Logic, Data processing" },
      { name: "Flask", level: 80, note: "RESTful Endpoints, Blueprints, Routing" },
      { name: "Node.js", level: 75, note: "Express servers, Async I/O, npm ecosystem" },
      { name: "REST API Integration", level: 90, note: "Axios, Fetch, Auth Headers, Error handling" },
      { name: "JWT Authentication", level: 82, note: "Bearer tokens, Protected routes, Role-based access" },
      { name: "SQLAlchemy", level: 78, note: "ORM models, Relationships, Migrations" }
    ],
    database: [
      { name: "MySQL", level: 82, note: "Relational Design, Joins, Indexing, Transactions" },
      { name: "MongoDB", level: 75, note: "Document models, Aggregations, Collections" },
      { name: "Schema Design", level: 80, note: "Normalization (1NF-3NF), Foreign keys, Integrity" },
      { name: "Query Optimization", level: 78, note: "Execution plans, B-Tree Indexes, Subqueries" }
    ],
    tools: [
      { name: "Git & GitHub", level: 88, note: "Branching, Pull Requests, Version Control" },
      // { name: "Gemini AI API", level: 80, note: "AI prompt engineering, Integration into apps" },
      { name: "EmailJS", level: 85, note: "Automated client notifications & alerts" },
      { name: "Vite & Webpack", level: 85, note: "Modern fast bundling, Dev Server, Hot Reload" },
      { name: "Postman", level: 82, note: "API testing, Payload verification, Environment configs" }
    ]
  },

  education: [
    {
      degree: "Bachelor of Commerce (B.Com)",
      institution: "Government Arts and Science College",
      location: "Nagercoil, Kanyakumari District",
      period: "Jul 2019 - Jun 2022",
      score: "80%",
      badge: "High Distinction",
      highlights: "Strong analytical acumen, quantitative calculations, and structured problem-solving skills transitioned into software engineering."
    }
  ],

  certifications: [
    {
      title: "Full Stack Web Development Certification",
      organization: "Professional Web Development Institute",
      badge: "Certified",
      skillsCovered: ["React.js", "Node.js", "Python / Flask", "MySQL", "JavaScript", "REST APIs"],
      description: "Comprehensive hands-on training spanning front-end design, back-end API construction, relational database normalization, and full-stack project deployment."
    }
  ]
};
