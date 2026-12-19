// /data/productData.js
// Complete product data for all Bharuwa Solutions products

const productData = {
  "b-erp-suite": {
    title: "B-ERP Suite",
    banner: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    category: "Enterprise Management",
    features: ["Modular Architecture", "AI-Powered Analytics", "Mobile-First Design", "Real-time Reporting"],
    description: "Unified enterprise resource planning platform integrating finance, operations, HR, and supply chain management into one intelligent AI-driven ecosystem.",
    overview: "B-ERP Suite transforms enterprise operations by unifying all business processes into a single, modular platform. From finance and manufacturing to HR and supply chain, B-ERP brings intelligence and automation to every department.",
    keyModules: [
      { name: "Finance & Accounting", desc: "Automated journal entries, real-time dashboards, audit trails" },
      { name: "Procurement", desc: "Purchase orders, vendor management, supplier scoring" },
      { name: "Manufacturing", desc: "MRP, production planning, batch tracking, quality control" },
      { name: "Sales & CRM", desc: "Lead management, quotations, order processing" },
      { name: "Inventory & WMS", desc: "Real-time stock tracking, warehouse management" },
      { name: "HRMS", desc: "Payroll, attendance, leave management, performance tracking" }
    ],
    benefits: [
      "40% reduction in operational costs through process automation",
      "Real-time visibility across all departments",
      "Scalable modular architecture that grows with your business",
      "Cloud-native with enterprise-grade security (ISO 27001, SOC2)",
      "4-12 weeks implementation with pre-configured templates"
    ]
  },

  "b-banking": {
    title: "B-Banking",
    banner: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80",
    category: "Financial Services",
    features: ["Core Banking System", "Digital Channels", "Regulatory Compliance", "Bilingual Support"],
    description: "Comprehensive digital banking platform combining CBS, ERP, and HRMS for cooperative banks, NBFCs, and rural financial institutions.",
    overview: "B-Banking modernizes financial institutions with an integrated platform that handles everything from core banking operations to regulatory compliance, digital channels, and back-office management.",
    keyModules: [
      { name: "Core Banking (CBS)", desc: "Deposits, loans, transactions with real-time processing" },
      { name: "Digital Banking", desc: "Internet banking, mobile apps, AEPS integration, kiosks" },
      { name: "Loan Management", desc: "Complete loan lifecycle from origination to closure" },
      { name: "Compliance & AML", desc: "RBI reporting, KYC automation, fraud detection" },
      { name: "Treasury & Investment", desc: "Investment tracking, portfolio management" },
      { name: "Branch Operations", desc: "Teller operations, cash management, reconciliation" }
    ],
    benefits: [
      "30-90 days deployment for multi-branch setups",
      "Supports 5000+ branches with centralized monitoring",
      "RBI-compliant with automated regulatory reporting",
      "Bilingual (English/Hindi) with regional language support",
      "AEPS and biometric integration for rural banking"
    ]
  },

  "b-health": {
    title: "B-Health",
    banner: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80",
    category: "Healthcare",
    features: ["HMIS", "EMR/EHR", "NABH Compliant", "ABDM Integration"],
    description: "Integrated hospital management system unifying clinical operations, administration, billing, and HRMS with NABH and ABDM compliance.",
    overview: "B-Health revolutionizes healthcare delivery with a comprehensive HMIS that connects patient care, clinical operations, pharmacy, diagnostics, and administration into one intelligent platform.",
    keyModules: [
      { name: "Patient Management", desc: "Registration, OPD/IPD, discharge, bed management" },
      { name: "EMR/EHR", desc: "Electronic medical records, e-prescriptions, clinical notes" },
      { name: "Lab & Diagnostics", desc: "Sample tracking, result reporting, LIMS integration" },
      { name: "Pharmacy", desc: "Inventory, prescription dispensing, expiry tracking" },
      { name: "Billing & Revenue", desc: "Automated billing, insurance claims, package management" },
      { name: "HRMS for Healthcare", desc: "Doctor/nurse scheduling, payroll, attendance" }
    ],
    benefits: [
      "NABH accreditation ready with built-in quality standards",
      "ABDM integration for Ayushman Bharat Digital Mission",
      "30% reduction in patient wait times",
      "Paperless operations with complete EMR",
      "Multi-facility management for hospital chains"
    ]
  },

  "b-pos-erp": {
    title: "B-POS ERP",
    banner: "https://images.unsplash.com/photo-1556742208-999815fca738?auto=format&fit=crop&w=1600&q=80",
    category: "Retail",
    features: ["Multi-Store POS", "Inventory Management", "Customer Loyalty", "GST Compliant"],
    description: "Connected point-of-sale solution with real-time inventory, multi-store management, and business intelligence for retail chains.",
    overview: "B-POS ERP transforms retail operations by combining fast billing, inventory management, customer loyalty programs, and analytics into one unified platform for multi-outlet businesses.",
    keyModules: [
      { name: "Quick Billing", desc: "Barcode scanning, multiple payment modes, instant receipts" },
      { name: "Inventory", desc: "Real-time stock tracking, automated reordering, transfers" },
      { name: "Customer Management", desc: "Loyalty programs, purchase history, targeted promotions" },
      { name: "Multi-Store Control", desc: "Centralized management, outlet performance tracking" },
      { name: "Analytics", desc: "Sales trends, profit margins, bestseller reports" },
      { name: "Promotions Engine", desc: "Discounts, combo offers, seasonal campaigns" }
    ],
    benefits: [
      "Works in offline mode for uninterrupted operations",
      "GST-compliant with automated calculation and filing",
      "10% revenue growth through better inventory management",
      "Hardware agnostic - works with any POS terminal",
      "Suitable for supermarkets, fashion, pharmacy, restaurants"
    ]
  },

  "b-people": {
    title: "B-People",
    banner: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80",
    category: "Human Resources",
    features: ["Payroll Automation", "Attendance Tracking", "Performance Management", "AI-Powered Insights"],
    description: "AI-powered HRMS platform for complete workforce management including recruitment, payroll, attendance, and performance tracking.",
    overview: "B-People is a comprehensive HR management system that automates and streamlines every aspect of workforce management, from onboarding to exit, with AI-driven insights and compliance automation.",
    keyModules: [
      { name: "Recruitment", desc: "Job posting, applicant tracking, interview scheduling" },
      { name: "Onboarding", desc: "Digital document collection, induction, training assignment" },
      { name: "Attendance & Leave", desc: "Biometric integration, leave management, shift planning" },
      { name: "Payroll", desc: "Automated salary processing, statutory compliance, tax calculation" },
      { name: "Performance", desc: "KPI tracking, appraisals, 360-degree feedback" },
      { name: "Employee Self-Service", desc: "Mobile app for leave requests, payslips, claims" }
    ],
    benefits: [
      "85% reduction in payroll processing time",
      "Automated PF, ESI, and tax compliance",
      "AI-powered talent analytics and attrition prediction",
      "Multi-location and multi-company support",
      "Mobile-first employee self-service portal"
    ]
  },

  "b-dms": {
    title: "B-DMS",
    banner: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
    category: "Distribution",
    features: ["Multi-Tier Distribution", "Channel Management", "Real-Time Tracking", "Analytics"],
    description: "Multi-tier distribution management system unifying stock control, billing, channel tracking, and distributor performance analytics.",
    overview: "B-DMS optimizes distribution networks by providing end-to-end visibility and control over distributors, stockists, retailers, and sales channels with intelligent route planning and performance tracking.",
    keyModules: [
      { name: "Distributor Management", desc: "Multi-level hierarchy, credit limits, target tracking" },
      { name: "Order Management", desc: "Order capture, approval workflows, allocation" },
      { name: "Inventory Control", desc: "Primary/secondary sales tracking, stock rotation" },
      { name: "Billing & Invoicing", desc: "Automated pricing, scheme calculation, GST compliance" },
      { name: "Returns & Claims", desc: "Return authorization, credit notes, claim processing" },
      { name: "Channel Analytics", desc: "Sales trends, distributor performance, territory insights" }
    ],
    benefits: [
      "15% improvement in distributor productivity",
      "Real-time visibility across distribution network",
      "Automated scheme and discount calculations",
      "Mobile app for on-field order booking",
      "Integration with B-Force for field sales automation"
    ]
  },

  "b-force": {
    title: "B-Force",
    banner: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=1600&q=80",
    category: "Sales Force Automation",
    features: ["Geo-Tracking", "Beat Planning", "Order Capture", "Real-Time Sync"],
    description: "Field sales team automation platform with GPS tracking, beat planning, order capture, and real-time data synchronization.",
    overview: "B-Force empowers field sales teams with mobile-first tools for territory management, customer visits, order taking, and performance tracking with GPS-based attendance and route optimization.",
    keyModules: [
      { name: "Beat Planning", desc: "Territory assignment, route optimization, visit scheduling" },
      { name: "Geo-Attendance", desc: "GPS-based check-in/out, location tracking" },
      { name: "Customer Visits", desc: "Visit documentation, order capture, feedback collection" },
      { name: "Order Management", desc: "Offline order booking, real-time sync, order status" },
      { name: "Expense Claims", desc: "Travel allowance, expense submission, approval workflow" },
      { name: "Performance Dashboard", desc: "Target vs achievement, visit compliance, productivity metrics" }
    ],
    benefits: [
      "25% increase in field force productivity",
      "Real-time manager visibility into field operations",
      "Offline mode for remote area operations",
      "Automated route optimization reduces travel time",
      "Integration with B-DMS and B-CRM"
    ]
  },

  "b-wms": {
    title: "B-WMS",
    banner: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
    category: "Warehouse Management",
    features: ["Inventory Tracking", "Barcode/RFID", "Space Optimization", "ERP Integration"],
    description: "Intelligent warehouse management system with real-time inventory visibility, barcode tracking, and seamless ERP synchronization.",
    overview: "B-WMS optimizes warehouse operations through automated inventory tracking, intelligent space utilization, pick-pack-ship workflows, and real-time integration with your ERP system.",
    keyModules: [
      { name: "Inbound Management", desc: "GRN, quality inspection, putaway optimization" },
      { name: "Inventory Control", desc: "Real-time stock visibility, bin management, FIFO/LIFO" },
      { name: "Outbound Management", desc: "Pick list generation, packing, shipping documentation" },
      { name: "Barcode/RFID", desc: "Automated scanning, tracking, and error reduction" },
      { name: "Space Optimization", desc: "Bin allocation, slotting optimization, layout planning" },
      { name: "Reporting & Analytics", desc: "Inventory aging, turnover ratios, warehouse KPIs" }
    ],
    benefits: [
      "30% improvement in warehouse efficiency",
      "99.9% inventory accuracy with barcode/RFID",
      "50% reduction in order fulfillment time",
      "Real-time ERP synchronization",
      "Support for multiple warehouse locations"
    ]
  },

  "b-live": {
    title: "B-Live",
    banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    category: "Business Intelligence",
    features: ["Real-Time Dashboards", "Mobile-First", "Custom Reports", "AI Insights"],
    description: "Mobile-first executive dashboard providing live business visibility, KPI tracking, and AI-powered insights for decision makers.",
    overview: "B-Live transforms business data into actionable insights with real-time dashboards, custom reports, and AI-powered analytics accessible anytime, anywhere on mobile devices.",
    keyModules: [
      { name: "Executive Dashboard", desc: "Real-time KPIs, sales, inventory, financial metrics" },
      { name: "Sales Analytics", desc: "Revenue trends, product performance, customer insights" },
      { name: "Financial Reports", desc: "P&L, cash flow, receivables, profitability analysis" },
      { name: "Operations Metrics", desc: "Production, inventory turnover, fulfillment rates" },
      { name: "Custom Reports", desc: "Drag-and-drop report builder, scheduled reports" },
      { name: "Alerts & Notifications", desc: "Threshold-based alerts, exception reporting" }
    ],
    benefits: [
      "Decision-making on-the-go with mobile dashboards",
      "Real-time data from all connected systems",
      "AI-powered predictive analytics and trends",
      "Role-based access for different management levels",
      "Works offline with automatic sync"
    ]
  },

  "b-order": {
    title: "B-Order",
    banner: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1600&q=80",
    category: "E-Commerce",
    features: ["Multi-Channel Commerce", "Order Management", "Payment Gateway", "Logistics Integration"],
    description: "Full-stack e-commerce platform for B2B, B2C, and hyperlocal retail with integrated inventory and order management.",
    overview: "B-Order enables businesses to launch and manage online storefronts across multiple channels with integrated inventory, payments, logistics, and customer management.",
    keyModules: [
      { name: "Storefront Builder", desc: "Customizable web and mobile commerce sites" },
      { name: "Product Management", desc: "Catalog, variants, pricing, promotions" },
      { name: "Order Processing", desc: "Cart, checkout, order tracking, returns" },
      { name: "Payment Integration", desc: "Multiple payment gateways, COD, wallets" },
      { name: "Logistics", desc: "Shipping integration, tracking, delivery management" },
      { name: "Customer Portal", desc: "Order history, wishlists, reviews, support" }
    ],
    benefits: [
      "Launch online store in days, not months",
      "Unified inventory across online and offline channels",
      "Supports B2B, B2C, and hyperlocal models",
      "SEO-optimized and mobile-responsive",
      "Integration with popular marketplaces"
    ]
  },

  "b-crm": {
    title: "B-CRM",
    banner: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    category: "Customer Relationship",
    features: ["Lead Management", "Sales Pipeline", "Marketing Automation", "Analytics"],
    description: "Customer relationship management system accelerating sales cycles with streamlined lead-to-conversion workflows and analytics.",
    overview: "B-CRM helps sales teams close deals faster with intelligent lead management, automated workflows, opportunity tracking, and data-driven insights.",
    keyModules: [
      { name: "Lead Management", desc: "Capture, qualification, assignment, nurturing" },
      { name: "Opportunity Tracking", desc: "Sales pipeline, deal stages, probability analysis" },
      { name: "Contact Management", desc: "360-degree customer view, interaction history" },
      { name: "Activity Management", desc: "Tasks, calls, meetings, follow-ups" },
      { name: "Marketing Automation", desc: "Email campaigns, segmentation, lead scoring" },
      { name: "Reports & Analytics", desc: "Conversion rates, pipeline health, forecast accuracy" }
    ],
    benefits: [
      "30% increase in sales conversion rates",
      "Automated lead routing and assignment",
      "Mobile app for sales teams on-the-go",
      "Email and calendar integration",
      "AI-powered lead scoring and recommendations"
    ]
  },

  "b-accounting": {
    title: "B-Accounting",
    banner: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    category: "Finance",
    features: ["General Ledger", "GST Compliance", "Bank Reconciliation", "Financial Reports"],
    description: "Complete financial management system with automated GST compliance, bank reconciliation, and comprehensive reporting.",
    overview: "B-Accounting streamlines financial operations with automated bookkeeping, tax compliance, multi-currency support, and real-time financial reporting.",
    keyModules: [
      { name: "General Ledger", desc: "Chart of accounts, journal entries, trial balance" },
      { name: "Accounts Payable", desc: "Vendor invoices, payment processing, aging analysis" },
      { name: "Accounts Receivable", desc: "Customer invoicing, payment collection, aging" },
      { name: "GST Management", desc: "Automated GST calculation, filing, reconciliation" },
      { name: "Bank Reconciliation", desc: "Automated matching, reconciliation reports" },
      { name: "Financial Reporting", desc: "P&L, balance sheet, cash flow, variance analysis" }
    ],
    benefits: [
      "100% GST compliance with auto-filing",
      "Real-time financial position visibility",
      "Multi-company and multi-currency support",
      "Audit-ready with complete trails",
      "Integration with banking systems"
    ]
  },

  "b-promanage": {
    title: "B-ProManage",
    banner: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
    category: "Project Management",
    features: ["Project Planning", "Tender Management", "Resource Allocation", "Cost Tracking"],
    description: "Comprehensive project and tender management system for bidding workflows, execution tracking, and resource optimization.",
    overview: "B-ProManage enables organizations to manage the complete project lifecycle from tender bidding through execution, with tools for planning, resource allocation, and cost control.",
    keyModules: [
      { name: "Tender Management", desc: "Bid preparation, document management, submission tracking" },
      { name: "Project Planning", desc: "Work breakdown, Gantt charts, milestone tracking" },
      { name: "Resource Management", desc: "Team allocation, capacity planning, utilization" },
      { name: "Time & Expense", desc: "Timesheet entry, expense claims, billing" },
      { name: "Budget Control", desc: "Cost estimation, budget vs actual, variance analysis" },
      { name: "Document Management", desc: "Project files, version control, collaboration" }
    ],
    benefits: [
      "30% improvement in project delivery timelines",
      "Complete tender-to-completion workflow",
      "Real-time project health monitoring",
      "Resource optimization and utilization tracking",
      "Integration with B-Accounting for financial control"
    ]
  },

  "b-dochub": {
    title: "B-Dochub",
    banner: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1600&q=80",
    category: "Document Management",
    features: ["Cloud Storage", "Version Control", "Access Management", "ERP Integration"],
    description: "Cloud-based document management system with version control, approval workflows, and seamless ERP integration.",
    overview: "B-Dochub provides secure, centralized document storage and management with powerful search, version control, and collaboration features integrated with your ERP system.",
    keyModules: [
      { name: "Document Repository", desc: "Centralized storage, folder structure, tagging" },
      { name: "Version Control", desc: "Document versioning, history tracking, rollback" },
      { name: "Access Control", desc: "Role-based permissions, sharing, expiry management" },
      { name: "Workflow Automation", desc: "Approval workflows, notifications, reminders" },
      { name: "Search & Retrieval", desc: "Full-text search, filters, quick access" },
      { name: "ERP Integration", desc: "Auto-linking documents to transactions, invoices" }
    ],
    benefits: [
      "Paperless operations with digital archiving",
      "70% faster document retrieval",
      "Audit trail for compliance",
      "Secure cloud storage with encryption",
      "Mobile access for on-the-go document viewing"
    ]
  },

  "b-optiasset": {
    title: "B-OptiAsset",
    banner: "https://images.unsplash.com/photo-1565728744382-61accd4aa148?auto=format&fit=crop&w=1600&q=80",
    category: "Asset Management",
    features: ["Asset Tracking", "Maintenance Scheduling", "Depreciation", "Lifecycle Management"],
    description: "Asset management system with complete lifecycle tracking, preventive maintenance scheduling, and automated depreciation.",
    overview: "B-OptiAsset helps organizations track and manage fixed assets from acquisition to disposal, with maintenance scheduling, depreciation calculations, and compliance reporting.",
    keyModules: [
      { name: "Asset Register", desc: "Asset catalog, location tracking, custody management" },
      { name: "Acquisition & Disposal", desc: "Purchase tracking, capitalization, disposal workflow" },
      { name: "Maintenance Management", desc: "Preventive maintenance, work orders, service history" },
      { name: "Depreciation", desc: "Multiple methods, automated calculation, reporting" },
      { name: "Insurance & Warranty", desc: "Policy tracking, claim management, renewal alerts" },
      { name: "Audit & Compliance", desc: "Physical verification, reconciliation, reports" }
    ],
    benefits: [
      "20% reduction in asset downtime",
      "Automated depreciation calculation",
      "Complete asset lifecycle visibility",
      "Barcode/RFID tagging support",
      "Integration with B-Accounting for financial reporting"
    ]
  },

  "b-governance": {
    title: "B-Governance",
    banner: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80",
    category: "Governance & Compliance",
    features: ["Compliance Management", "Policy Tracking", "Audit Trails", "Risk Management"],
    description: "Digital governance platform enabling transparency, compliance monitoring, policy management, and risk assessment.",
    overview: "B-Governance provides comprehensive tools for organizations to manage regulatory compliance, internal policies, risk assessment, and governance reporting with complete audit trails.",
    keyModules: [
      { name: "Compliance Tracking", desc: "Regulatory requirements, deadline monitoring, status tracking" },
      { name: "Policy Management", desc: "Policy repository, version control, acknowledgment tracking" },
      { name: "Risk Management", desc: "Risk identification, assessment, mitigation planning" },
      { name: "Audit Management", desc: "Audit planning, finding tracking, corrective actions" },
      { name: "Incident Reporting", desc: "Incident logging, investigation, resolution tracking" },
      { name: "Board Management", desc: "Meeting scheduling, agenda, minutes, resolutions" }
    ],
    benefits: [
      "100% compliance visibility and tracking",
      "Automated compliance deadline alerts",
      "Complete audit trail for all activities",
      "Risk-based approach to governance",
      "Board portal for secure document access"
    ]
  },

  "b-education": {
    title: "B-Education",
    banner: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
    category: "Education",
    features: ["Student Management", "Academics", "Fee Management", "Parent Portal"],
    description: "Mobile-compatible education ERP designed for schools, colleges, and multi-institution networks with complete academic management.",
    overview: "B-Education digitizes educational institutions with modules for admissions, academics, examinations, fee management, and communication, accessible via mobile apps for students and parents.",
    keyModules: [
      { name: "Student Management", desc: "Admissions, enrollment, student records, alumni" },
      { name: "Academic Planning", desc: "Curriculum, timetable, lesson planning, attendance" },
      { name: "Examination", desc: "Exam scheduling, marks entry, report cards, analytics" },
      { name: "Fee Management", desc: "Fee structure, collection, receipts, defaulter tracking" },
      { name: "Library Management", desc: "Book catalog, issue/return, fines, digital library" },
      { name: "Communication", desc: "SMS/email notifications, parent portal, announcements" }
    ],
    benefits: [
      "Complete paperless campus operations",
      "Real-time parent-teacher communication",
      "Mobile app for students and parents",
      "Multi-institution support for educational groups",
      "Online admission and fee payment"
    ]
  },

  "b-annadata": {
    title: "B-Annadata",
    banner: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=80",
    category: "Agriculture",
    features: ["Farmer Connect", "Market Linkage", "Multi-Lingual", "Payment Integration"],
    description: "Multi-lingual agricultural ecosystem connecting farmers with markets, buyers, and agricultural services.",
    overview: "B-Annadata bridges the gap between farmers and markets by providing a digital platform for crop listing, price discovery, buyer connections, and direct transactions in multiple Indian languages.",
    keyModules: [
      { name: "Farmer Registration", desc: "Profile creation, land details, crop information" },
      { name: "Crop Listing", desc: "Produce listing, quality specs, expected harvest" },
      { name: "Market Linkage", desc: "Buyer matching, price comparison, negotiations" },
      { name: "Order Management", desc: "Purchase orders, delivery scheduling, tracking" },
      { name: "Payment System", desc: "Secure payments, bank transfer, digital wallets" },
      { name: "Advisory Services", desc: "Weather updates, crop advisory, market trends" }
    ],
    benefits: [
      "Direct farm-to-market connectivity",
      "Better price realization for farmers (15-20%)",
      "Multi-lingual interface (Hindi, English, regional)",
      "Digital payment integration",
      "SMS and mobile app for easy access"
    ]
  },

  "b-haritkranti": {
    title: "B-Haritkranti",
    banner: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1600&q=80",
    category: "Agriculture",
    features: ["Farm Management", "Crop Planning", "Inventory Tracking", "Analytics"],
    description: "Smart agriculture platform empowering farmers from land preparation through harvest, storage, and produce management.",
    overview: "B-Haritkranti provides farmers with digital tools for farm planning, crop management, input tracking, harvest recording, and produce management with data-driven insights.",
    keyModules: [
      { name: "Land Management", desc: "Farm mapping, plot details, soil information" },
      { name: "Crop Planning", desc: "Crop selection, sowing schedule, resource planning" },
      { name: "Input Management", desc: "Seeds, fertilizers, pesticides tracking and usage" },
      { name: "Activity Tracking", desc: "Farming activities, labor, equipment usage" },
      { name: "Harvest Management", desc: "Yield recording, quality grading, storage" },
      { name: "Analytics", desc: "Cost analysis, yield trends, profitability reports" }
    ],
    benefits: [
      "20-25% improvement in farm productivity",
      "Scientific crop planning and scheduling",
      "Input cost tracking and optimization",
      "Harvest-to-market traceability",
      "Mobile-first for easy farmer adoption"
    ]
  },

  "b-dkd": {
    title: "B-DKD (Dharti Ka Doctor)",
    banner: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1600&q=80",
    category: "Agriculture",
    features: ["Soil Health", "Crop Advisory", "Decision Support", "Weather Integration"],
    description: "Agricultural decision-support system providing farm-level advisory on soil health, crop selection, and farming practices.",
    overview: "B-DKD (Dharti Ka Doctor) acts as a digital agricultural advisor, analyzing soil health, weather patterns, and crop conditions to provide personalized recommendations to farmers.",
    keyModules: [
      { name: "Soil Testing", desc: "Soil sample analysis, nutrient mapping, recommendations" },
      { name: "Crop Advisory", desc: "Crop selection based on soil, weather, market demand" },
      { name: "Fertilizer Recommendation", desc: "Customized fertilizer plan based on soil health" },
      { name: "Pest & Disease Management", desc: "Early warning, identification, treatment advice" },
      { name: "Weather Integration", desc: "Localized weather forecasts, alerts, planning" },
      { name: "Knowledge Base", desc: "Best practices, FAQs, video tutorials" }
    ],
    benefits: [
      "30% reduction in fertilizer costs through optimization",
      "Improved soil health and sustainability",
      "Localized crop recommendations",
      "Early pest/disease detection and prevention",
      "Integration with B-Haritkranti for complete farm management"
    ]
  },

  "b-ehsmart": {
    title: "B-EHSmart",
    banner: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=80",
    category: "Environment, Health & Safety",
    features: ["Risk Assessment", "Incident Management", "Audit Compliance", "Safety Training"],
    description: "Enterprise EHS platform for comprehensive risk assessment, incident tracking, audit compliance, and safety management.",
    overview: "B-EHSmart helps organizations manage workplace safety, environmental compliance, and health regulations with systematic risk assessments, incident tracking, and regulatory reporting.",
    keyModules: [
      { name: "Risk Assessment", desc: "Hazard identification, risk matrix, mitigation plans" },
      { name: "Incident Management", desc: "Incident reporting, investigation, corrective actions" },
      { name: "Audit & Inspection", desc: "Audit scheduling, checklist, findings, compliance" },
      { name: "Permit Management", desc: "Work permits, safety clearances, approvals" },
      { name: "Training", desc: "Safety training scheduling, certification tracking" },
      { name: "Compliance", desc: "Regulatory tracking, reporting, documentation" }
    ],
    benefits: [
      "40% reduction in workplace incidents",
      "Complete regulatory compliance tracking",
      "Digital incident reporting with mobile app",
      "Predictive analytics for risk prevention",
      "Integration with B-HRMS for training tracking"
    ]
  },

  "b-gis": {
    title: "B-GIS",
    banner: "https://images.unsplash.com/photo-1569163139394-de4798aa62b5?auto=format&fit=crop&w=1600&q=80",
    category: "Geospatial Intelligence",
    features: ["Spatial Analysis", "Asset Mapping", "Territory Planning", "Route Optimization"],
    description: "Geo-intelligence platform enabling spatial analysis, asset mapping, territory planning, and location-based decision making.",
    overview: "B-GIS provides powerful geospatial tools for visualizing, analyzing, and managing location-based data with applications in sales territory management, asset tracking, and logistics optimization.",
    keyModules: [
      { name: "Map Visualization", desc: "Interactive maps, layers, spatial data visualization" },
      { name: "Asset Mapping", desc: "GPS-based asset location, tracking, geofencing" },
      { name: "Territory Management", desc: "Sales territory design, beat planning, coverage" },
      { name: "Route Optimization", desc: "Shortest path, vehicle routing, logistics planning" },
      { name: "Spatial Analysis", desc: "Proximity analysis, heat maps, demographic data" },
      { name: "Location Intelligence", desc: "Site selection, market analysis, trend mapping" }
    ],
    benefits: [
      "25% improvement in field force efficiency",
      "Optimized territory allocation and coverage",
      "Real-time asset location tracking",
      "Data-driven site selection and expansion",
      "Integration with B-Force and B-DMS"
    ]
  },

  "b-genx-erp": {
    title: "B-GenX ERP",
    banner: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    category: "Enterprise Management",
    features: ["Process Automation", "Integration Hub", "Scalability", "Industry Templates"],
    description: "Next-generation ERP solution designed for modern businesses with advanced process automation and business intelligence.",
    overview: "B-GenX ERP represents the next evolution in enterprise management, combining AI, automation, and best practices to deliver a comprehensive business management platform.",
    keyModules: [
      { name: "Financial Management", desc: "Complete accounting, budgeting, financial planning" },
      { name: "Supply Chain", desc: "Procurement, inventory, warehouse, logistics" },
      { name: "Manufacturing", desc: "Production planning, shop floor, quality management" },
      { name: "Sales & Distribution", desc: "Order management, pricing, channel management" },
      { name: "Business Intelligence", desc: "Dashboards, analytics, predictive insights" },
      { name: "Integration Platform", desc: "API connectivity, third-party integrations" }
    ],
    benefits: [
      "Rapid deployment with industry templates",
      "AI-powered process automation",
      "Cloud-native architecture for scalability",
      "360-degree business visibility",
      "Seamless integration with other B-Suite products"
    ]
  },

  "b-smart": {
    title: "B-Smart",
    banner: "https://images.unsplash.com/photo-1556155092-8707de31f9c4?auto=format&fit=crop&w=1600&q=80",
    category: "Mobile Application",
    features: ["Digital Card", "Farmer Services", "Transaction History", "Multi-Lingual"],
    description: "Official mobile application for the Kisan Samridhi Card providing farmers with digital identity and agricultural services.",
    overview: "B-Smart is the official mobile app for Kisan Samridhi Card holders, providing farmers with digital identity, access to government schemes, market information, and agricultural services.",
    keyModules: [
      { name: "Digital Card", desc: "Virtual Kisan Samridhi Card with QR code" },
      { name: "Profile Management", desc: "Farmer details, land records, crop information" },
      { name: "Scheme Access", desc: "Government schemes, subsidies, benefits enrollment" },
      { name: "Market Information", desc: "Mandi prices, demand trends, weather updates" },
      { name: "Transaction History", desc: "Purchase records, payment history, beneficiary tracking" },
      { name: "Advisory Services", desc: "Crop advisory, expert helpline, knowledge resources" }
    ],
    benefits: [
      "Single digital identity for all farmer services",
      "Easy access to government schemes and subsidies",
      "Real-time market price information",
      "Multi-lingual support for wider adoption",
      "Offline functionality for limited connectivity areas"
    ]
  }
};

export default productData;