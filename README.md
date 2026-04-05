# Finance Dashboard

A modern, responsive Finance Dashboard Web App built with React (Vite) and Tailwind CSS that helps users track their income, expenses, and spending patterns with a clean, professional interface.

## 🎯 Features

### 📊 Dashboard Overview
- **Summary Cards**: Display Total Balance, Total Income, and Total Expenses with icons and hover effects
- **Balance Trend Chart**: Line chart showing balance changes over time using Recharts
- **Spending by Category**: Interactive pie/donut chart with percentage breakdowns
- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop

### 💸 Transactions Management
- **Complete CRUD Operations**: Add, edit, and delete transactions (Admin only)
- **Advanced Filtering**: Filter by type (Income/Expense), category, and search functionality
- **Sorting Options**: Sort by date or amount in ascending/descending order
- **Clean Table Layout**: Responsive table with hover effects and clear data hierarchy

### 🔐 Role-Based Access Control
- **Viewer Role**: Read-only access to all dashboard features
- **Admin Role**: Full access including transaction management
- **Role Switcher**: Easy toggle between roles in the header
- **UI Adaptation**: Interface elements show/hide based on user role

### 📈 Smart Insights
- **Spending Analysis**: Automatic identification of highest spending categories
- **Monthly Comparisons**: Compare current month spending with previous month
- **Savings Rate Tracking**: Monitor your savings rate with recommendations
- **Actionable Advice**: Smart suggestions for improving financial health

### 🎨 User Experience
- **Dark Mode**: Toggle between light and dark themes with smooth transitions
- **Toast Notifications**: Non-intrusive feedback for user actions
- **Smooth Animations**: Subtle hover effects and transitions throughout
- **Professional Design**: Clean, fintech-style interface similar to Stripe/Razorpay

### 💾 Data Management
- **Local Storage**: All data persists locally in the browser
- **CSV Export**: Export transactions as CSV files for external analysis
- **Sample Data**: Pre-populated with sample transactions for immediate testing

## 🧱 Tech Stack

- **Frontend**: React 18 with functional components and hooks
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persist middleware
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date formatting and manipulation

## 📁 Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── UI/                 # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Toast.jsx
│   │   ├── Dashboard/          # Dashboard-specific components
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── BalanceChart.jsx
│   │   │   └── SpendingChart.jsx
│   │   ├── Transactions/        # Transaction management
│   │   │   └── TransactionTable.jsx
│   │   ├── Insights/           # Financial insights
│   │   │   └── Insights.jsx
│   │   └── Header/             # Header with controls
│   │       └── Header.jsx
│   ├── store/
│   │   └── financeStore.js     # Zustand store with persistence
│   ├── App.jsx                 # Main application component
│   ├── main.jsx               # Application entry point
│   └── index.css              # Tailwind CSS imports
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd finance-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎮 Usage Guide

### Adding Transactions (Admin Only)
1. Switch to Admin role using the dropdown in the header
2. Click "Add Transaction" button in the Transactions section
3. Fill in the transaction details:
   - Date: Transaction date
   - Amount: Transaction amount
   - Type: Income or Expense
   - Category: Select from predefined categories
   - Description: Optional description
4. Click "Add Transaction" to save

### Managing Transactions (Admin Only)
- **Edit**: Click the edit icon (pencil) in the actions column
- **Delete**: Click the delete icon (trash) in the actions column
- **Filter**: Use the filters above the table to narrow down transactions
- **Search**: Use the search bar to find specific transactions

### Switching Roles
- Use the role dropdown in the header to switch between Viewer and Admin
- Viewer: Read-only access
- Admin: Full access including transaction management

### Dark Mode
- Click the moon/sun icon in the header to toggle between light and dark themes
- Your preference is saved automatically

### Exporting Data
- Click "Export CSV" button in the header
- Transactions will be downloaded as a CSV file
- Filename includes the current date

## 🎨 Design Features

### Visual Design
- **Clean Typography**: Clear hierarchy with consistent spacing
- **Color System**: Semantic colors for success, danger, warning states
- **Smooth Transitions**: Hover effects and micro-interactions
- **Responsive Grid**: Adapts seamlessly to different screen sizes

### User Experience
- **Intuitive Navigation**: Clear sections and logical flow
- **Immediate Feedback**: Toast notifications for all actions
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Performance**: Optimized rendering and state management

## 🔧 Customization

### Adding New Categories
Edit the `categories` array in `src/store/financeStore.js`:

```javascript
const categories = [
  'Food & Dining',
  'Shopping',
  // Add your new categories here
];
```

### Modifying Colors
Update the color palette in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      success: { /* your colors */ },
      danger: { /* your colors */ }
    }
  }
}
```

### Adding New Insights
Extend the `getInsights()` function in `src/components/Insights/Insights.jsx` to add custom financial analysis.

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Android Chrome)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the UI framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Recharts](https://recharts.org/) for the charting library
- [Zustand](https://github.com/pmndrs/zustand) for state management
- [Lucide](https://lucide.dev/) for the icon library

---

## 🚀 Ready to Sell Features

This Finance Dashboard is built with production-ready quality:

✅ **Professional Design**: Clean, modern interface that rivals commercial fintech apps  
✅ **Full Functionality**: Complete CRUD operations, filtering, sorting, and analytics  
✅ **Responsive Design**: Works perfectly on all devices and screen sizes  
✅ **Performance**: Optimized with fast load times and smooth interactions  
✅ **Data Persistence**: Local storage ensures data isn't lost on refresh  
✅ **Export Features**: CSV export for data analysis and reporting  
✅ **Role Management**: Built-in user role system for different access levels  
✅ **Dark Mode**: Modern dark/light theme toggle  
✅ **Smart Insights**: Automated financial analysis and recommendations  
✅ **Clean Code**: Well-structured, maintainable codebase with proper separation of concerns  

Perfect for SaaS products, internal tools, or as a foundation for more complex financial applications!
