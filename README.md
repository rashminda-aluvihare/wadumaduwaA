# 🪵 වඩු මඩුව (Wadu Maduwa) - Standalone Admin Management Portal

Dedicated staff administration portal for **වඩු මඩුව (Wadu Maduwa Carpentry Workshop)**, separated cleanly from the customer-facing website.

## Features
- **Secure Admin Login** (connects to Spring Boot `/api/auth/login` with local demo fallback)
- **Executive KPI Dashboard**: Order volume, pending/completed orders, inquiries, catalog items, and quotations
- **Custom Orders Desk**: Manage 3D custom carpentry orders and status lifecycle
- **Customer Inquiries Desk**: Track inquiries and follow up via WhatsApp
- **Product Catalog CRUD**: Add, edit, and manage workshop products and pricing
- **Project Gallery Manager**: Publish and manage completed carpentry projects
- **Quotation Builder**: Create itemized estimates (material, labour, transport)
- **Workshop Settings**: Configure contact details, WhatsApp number, address, and operating hours

## Folder Structure
```text
├── public/
│   ├── images/
│   │   ├── doors/
│   │   ├── cupboards/
│   │   └── stairs/
│   └── logo.png
├── src/
│   ├── assets/
│   ├── config/
│   │   └── env.js
│   ├── data/
│   │   └── seedData.js
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   └── AdminLoginPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── netlify.toml
├── package.json
├── vercel.json
└── vite.config.js
```

## Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:5174` in your browser.

### Environment Variables (Optional)
Copy `.env.example` to `.env` to customize the backend API and public website links:
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_PUBLIC_WEBSITE_URL=https://wadumaduwa.vercel.app
```
