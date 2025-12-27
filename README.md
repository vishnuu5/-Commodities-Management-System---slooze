# Commodities Management System

A comprehensive role-based product management system built for the Slooze take-home challenge. Features include authentication, dashboard analytics, product CRUD operations, and light/dark theme support.

## Features Implemented

### Core Features (100 Points)

1. **Login & Authentication (5 Points)**

   - Email/password authentication
   - Secure session management with localStorage
   - Role-based access (Manager & Store Keeper)

2. **Dashboard (30 Points)**

   - Manager-only access with role-based routing
   - Multiple interactive charts (Bar, Line, Area charts)
   - Real-time statistics cards
   - Recent sales tracking
   - Payment history
   - Top performing products

3. **View All Products (10 Points)**

   - Accessible to both Manager and Store Keeper roles
   - Sortable product table
   - Published/Draft tabs
   - Pagination (15 products per page)
   - Product statistics cards

4. **Add/Edit Products (15 Points)**

   - Full CRUD operations
   - Form validation
   - Image upload placeholders
   - Product categorization
   - Pricing and discount management

5. **Light/Dark Mode Toggle (15 Points)**
   - Persistent theme switching
   - Smooth transitions
   - Complete UI coverage

### Bonus Features (25 Points)

6. **Role-Based Menu Restrictions (25 Points)**
   - Dynamic sidebar menu based on user role
   - Manager sees: Dashboard, All Analytics, Finances
   - Store Keeper sees: Products, Account Settings
   - Router guards preventing unauthorized access
   - Disabled buttons for restricted features

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: JavaScript (.jsx files)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **State Management**: React Context API
- **Storage**: localStorage (Mock API + Data)

## Deployment URL

[View Project]()

## Installation & Setup

### Steps

1. **Clone/Download the project**

**GIt Clone**

```bash
https://github.com/vishnuu5/-Commodities-Management-System---slooze.git
```

2. **Install dependencies**

```bash
npm install
```

3. **Run development server**

```bash
   npm run dev
```

4. **Open in browser**

```
http://localhost:3000
```

## Demo Credentials

### Manager Account

- **Email**: manager@slooze.com
- **Password**: manager123
- **Access**: Full access to dashboard, analytics, products

### Store Keeper Account

- **Email**: keeper@slooze.com
- **Password**: keeper123
- **Access**: Products and account settings only

## Key Features Walkthrough

### 1. Authentication Flow

- Split-screen login page matching Figma design
- Email/password validation
- Terms and conditions checkbox
- Session persistence with localStorage
- Automatic routing based on role

### 2. Role-Based Access Control (Bonus)

**Manager Role:**

- Dashboard with charts and analytics
- Full product management
- Analytics section
- Finances section
- All menu items visible

**Store Keeper Role:**

- ❌ Dashboard (redirected to products)
- ✅ View products
- ✅ Add/Edit products
- ❌ Analytics (menu hidden)
- ❌ Finances (menu hidden)
- ✅ Account settings

### 3. Dashboard (Manager Only)

- 4 statistics cards (Earning, Views, Sales, Subscriptions)
- Overview bar chart
- Recent sales list with avatars
- Multiple earnings charts (line, area, bar)
- Weekly earnings chart
- Subscriptions trend chart
- Top sales products table
- Payment history with status badges
- Subscription performers card

### 4. Product Management

- Published/Draft tabs
- Search and filter functionality
- Sortable columns (Name, Views, Pricing, Revenue)
- Bulk selection with checkboxes
- Edit and Delete actions
- Pagination controls
- Statistics cards above table
- Add new product form with:
  - General information
  - Category selection
  - Description and tags
  - Pricing and discounts
  - Image upload placeholders

### 5. Theme System

- Toggle button in header
- Persists across sessions
- Smooth color transitions
- Complete coverage of all UI elements
- Uses CSS variables for theming

## Mock Data & API

### Local Storage Structure

```javascript
// User Storage
cms_current_user: {
  id, email, role, name;
}
cms_users: [{ id, email, password, role, name }];

// Products Storage
cms_products: [{ id, name, category, price, views, revenue, status }];

// Theme Storage
cms_theme: "light" | "dark";
```

### Mock API Functions

- `login(email, password)` - Authenticate user
- `signUp(email, password, name, role)` - Register new user
- `logout()` - Clear session
- `getProducts(filters)` - Fetch products with filters
- `createProduct(data)` - Add new product
- `updateProduct(id, data)` - Update product
- `deleteProduct(id)` - Remove product
- `getDashboardStats()` - Get analytics data

## Responsive Design

The application is fully responsive and tested on:

- Desktop (1920x1080)
- Laptop (1366x768)
- Tablet (768x1024)
- Mobile (375x667)

Key responsive features:

- Collapsible sidebar on mobile
- Stacked layouts for smaller screens
- Touch-friendly buttons and controls
- Optimized charts for mobile viewing

## Design Decisions

### Color Palette

- **Primary**: Default theme colors for branding
- **Charts**: Multiple chart colors for data visualization
- **Neutrals**: Gray scale for backgrounds and borders
- **Semantic**: Green for success, red for errors

### Typography

- **Headings**: Geist Sans (bold weights)
- **Body**: Geist Sans (regular/medium)
- **Monospace**: Geist Mono for numbers/code

### Layout

- **Flexbox**: Primary layout method
- **Grid**: Used for dashboard cards and footer
- **Spacing**: Tailwind spacing scale (consistent gaps)

## License

MIT

This project is built for the Slooze take-home challenge.

---
