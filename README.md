# 🍽️ Dealdine — Restaurant Deals Discovery Platform

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Private-red)](LICENSE)

Dealdine is a modern, full-featured web application that helps users discover real-time restaurant deals, promotions, and exclusive offers near them. Built with React 19, Vite, and Tailwind CSS, it provides a seamless experience for both diners looking for great deals and restaurant owners wanting to showcase their promotions.

## ✨ Features

### 🍕 For Diners

- **Smart Search** — AI-powered search with autocomplete, cuisine filters, and location awareness
- **🗺️ Map Integration** — Visual map-based discovery to explore restaurants and deals around you
- **🔍 Advanced Filters** — Filter by price, distance, rating, cuisine, deal type, and availability
- **🏪 Restaurant Profiles** — Rich profiles with menus, photos, hours, and real customer reviews
- **⭐ Reviews & Ratings** — Authentic customer reviews to help you choose the best dining experience
- **❤️ Favorites Collection** — Save and organize your favorite restaurants into personalized collections
- **🔔 Smart Notifications** — Get alerts when your favorite restaurants post new deals or flash offers
- **📅 Reservations** — Book tables directly through the platform with deal pre-applied
- **📱 QR Code Deals** — Scan QR codes at restaurants to unlock exclusive in-store promotions
- **🤖 AI Recommendations** — Personalized suggestions based on your preferences, history, and location

### 👨‍🍳 For Restaurant Owners

- **📊 Business Analytics** — Comprehensive dashboards with insights on campaigns, traffic, and revenue
- **📢 Promotion Management** — Create, schedule, and manage deals and promotions effortlessly
- **👥 Customer Insights** — Understand your diners' preferences and behavior

### 🌟 Platform Highlights

- **📱 Mobile First** — Responsive design that works beautifully on all devices
- **⚡ Real-time Updates** — Live deal availability and notifications
- **🔐 Secure Authentication** — Powered by Base44 SDK with email/password and Google OAuth support
- **🎨 Smooth Animations** — Powered by Framer Motion and GSAP for a polished user experience

## 🚀 Tech Stack

| ### Category      | ### Technology                                                             |
| ----------------- | -------------------------------------------------------------------------- |
| **Framework**     | [React 19](https://react.dev/)                                             |
| **Build Tool**    | [Vite](https://vitejs.dev/)                                                |
| **Styling**       | [Tailwind CSS](https://tailwindcss.com/)                                   |
| **Animations**    | [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/) |
| **UI Components** | [Radix UI](https://www.radix-ui.com/) (headless primitives)                |
| **Routing**       | [React Router v7](https://reactrouter.com/)                                |
| **Data Fetching** | [TanStack React Query](https://tanstack.com/query)                         |
| **Charts**        | [Recharts](https://recharts.org/)                                          |
| **Backend SDK**   | [Base44](https://base44.com/)                                              |
| **Icons**         | [Lucide React](https://lucide.dev/)                                        |

### Platform Highlights

- **Mobile First** — Responsive design that works beautifully on all devices.
- **Real-time Updates** — Live deal availability and notifications.
- **Secure Authentication** — Powered by Base44 SDK with email/password and Google OAuth support.
- **Smooth Animations** — Powered by Framer Motion and GSAP for a polished user experience.

## 📁 Project Structure

```
src/
├── api/                    # API client configuration
│   └── base44Client.js     # Base44 SDK client setup
├── assets/
│   └── images/             # Images (food, people, restaurants)
├── components/
│   ├── landing/            # Landing page sections
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── FeaturesSection.jsx
│   │   ├── PopularDeals.jsx
│   │   ├── FeaturedRestaurants.jsx
│   │   ├── PricingSection.jsx
│   │   ├── FAQSection.jsx
│   │   ├── Footer.jsx
│   │   └── ... (17 sections total)
│   └── ui/                 # Reusable UI primitives (Radix-based)
│       ├── button.jsx
│       ├── dialog.jsx
│       ├── input.jsx
│       ├── card.jsx
│       └── ... (40+ components)
├── hooks/                  # Custom React hooks
├── lib/                    # Core library code
│   ├── AuthContext.jsx      # Authentication context & provider
│   ├── app-params.js        # App configuration parameters
│   ├── constants.js         # App-wide constants
│   ├── query-client.js      # TanStack Query client config
│   └── utils.js             # Utility functions
├── pages/                  # Route pages
│   ├── Home.jsx             # Landing page
│   ├── Login.jsx            # Login page
│   ├── Register.jsx         # Registration with OTP verification
│   ├── ForgotPassword.jsx   # Password reset request
│   └── ResetPassword.jsx    # Password reset form
├── App.jsx                  # Root app with providers & routing
├── main.jsx                 # Application entry point
└── index.css                # Global styles & Tailwind directives
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd dealdine

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will start at `http://localhost:5173/`.

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_BASE44_APP_ID=your_base44_app_id
VITE_BASE44_FUNCTIONS_VERSION=your_version
VITE_BASE44_APP_BASE_URL=your_base_url
```

## 📜 Available Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the development server   |
| `npm run build`   | Build the app for production   |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Run ESLint across the codebase |

## 🔐 Authentication

Dealdine uses the **Base44 SDK** for authentication, supporting:

- **Email & Password** — Standard login with email and password.
- **Google OAuth** — One-click login/signup with Google.
- **Email Verification** — OTP-based email verification during registration.
- **Password Reset** — Forgot password flow with email reset link.

## 🎨 Design

- **Color Palette**: Warm orange/brand accents (`#FF6B35`) on a clean neutral background.
- **Typography**: Uses a custom font stack with `font-heading` for headings.
- **Animations**: Scroll-triggered animations, parallax effects, and micro-interactions.
- **Layout**: Fully responsive, mobile-first design with a max-width container.

## 💻 Live Preview

Here is the Link of Live Preview: https://deal-dine.vercel.app/

## 📄 License

This project is private and proprietary.
