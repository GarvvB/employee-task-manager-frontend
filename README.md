# 📋 Employee Task Manager - Frontend (Mock Data)

A modern, responsive React application for managing employee tasks using mock data with localStorage persistence. Built with React, Vite, Tailwind CSS, and Framer Motion.

![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16-FF0055?style=for-the-badge&logo=framer&logoColor=white)

## 🌟 Features

- ✅ **View Employees & Tasks** - Display all employees with their assigned tasks
- ✅ **Advanced Filtering** - Filter tasks by status (Pending/In Progress/Completed) and employee
- ✅ **Add Tasks** - Create new tasks with local updates
- ✅ **Update Task Status** - Inline status updates with dropdown
- ✅ **Dashboard Statistics** - Real-time task metrics and completion rates
- ✅ **localStorage Persistence** - Data persists across browser sessions
- ✅ **Smooth Animations** - Beautiful transitions with Framer Motion
- ✅ **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

## 🎥 Screenshots

### Dashboard View
<img width="1904" height="1028" alt="image" src="https://github.com/user-attachments/assets/fd31267c-ec90-4d44-998d-99fc8e6a339b" />

*Main dashboard showing statistics cards, task list, and employee list*

### Task Filtering
<img width="1919" height="1034" alt="image" src="https://github.com/user-attachments/assets/fd726b43-0f59-44d9-92b0-a4f1ba1dce34" />

*Advanced filtering options for tasks*

### Add Task Modal
<img width="1917" height="985" alt="image" src="https://github.com/user-attachments/assets/327aadcb-415c-4feb-8956-7a5a8d16b50d" />

*Modal form for creating new tasks*

## 🚀 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2 | UI Library |
| **Vite** | 5.0 | Build Tool & Dev Server |
| **Tailwind CSS** | 3.3 | Utility-First CSS Framework |
| **Framer Motion** | 10.16 | Animation Library |
| **localStorage** | Browser API | Client-Side Data Persistence |

## 📁 Project Structure

```
frontend-mock/
├── src/
│   ├── components/
│   │   ├── AddTaskModal.jsx      # Modal for adding tasks
│   │   ├── EmployeeList.jsx      # Employee cards with task counts
│   │   ├── Filters.jsx           # Status and employee filters
│   │   ├── StatsCard.jsx         # Animated statistics cards
│   │   └── TaskList.jsx          # Task list with inline updates
│   ├── data/
│   │   └── mockData.json         # Mock employee and task data
│   ├── pages/
│   │   └── Dashboard.jsx         # Main dashboard page
│   ├── App.jsx                   # Root component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GarvvB/employee-task-manager-frontend.git
   cd employee-task-manager-frontend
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
   
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📊 Mock Data Structure

### Employees
```json
{
  "id": 1,
  "name": "John Doe",
  "role": "Frontend Developer",
  "email": "john.doe@company.com"
}
```

### Tasks
```json
{
  "id": 1,
  "title": "Design landing page mockup",
  "status": "Completed",
  "dueDate": "2024-01-15",
  "employeeId": 4
}
```

## 🎯 Key Components

### Dashboard
Main page component that orchestrates all other components and manages application state.

### StatsCard
Displays summary statistics with animated gradient backgrounds and smooth transitions.

### EmployeeList
Shows all employees with their task counts in an organized card layout.

### TaskList
Displays filtered tasks with inline status updates and employee information.

### Filters
Provides filtering options by status and employee with real-time updates.

### AddTaskModal
Modal form for creating new tasks with validation and smooth animations.

## 💾 Data Persistence

- Data is automatically saved to localStorage on every change
- On app load, data is restored from localStorage if available
- Falls back to mock data if no saved data exists
- Supports full CRUD operations locally

## 🎨 UI Features

- **Gradient Backgrounds** - Beautiful color gradients throughout
- **Smooth Transitions** - Framer Motion animations on all interactions
- **Responsive Grid Layouts** - Adapts to any screen size
- **Hover Effects** - Interactive feedback on all clickable elements
- **Color-Coded Status Badges** - Visual status indicators
- **Modern Card Design** - Clean, professional card-based layout

## 📝 Assumptions

1. Task IDs are auto-generated based on the highest existing ID + 1
2. Employee data is read-only (no CRUD operations for employees)
3. All dates are in YYYY-MM-DD format
4. Status values are limited to: "Pending", "In Progress", "Completed"
5. localStorage is available and enabled in the browser
6. No authentication or authorization required
7. Single-user application (no concurrent user handling)
8. Maximum of 100 tasks supported for optimal performance

## ✨ Bonus Features Implemented

- ✅ **localStorage Persistence** - Data survives page refreshes
- ✅ **Framer Motion Animations** - Smooth, professional animations
- ✅ **Inline Status Updates** - Quick status changes without forms
- ✅ **Real-time Statistics** - Dashboard updates automatically
- ✅ **Advanced Filtering** - Multiple filter combinations
- ✅ **Responsive Design** - Works on all devices
- ✅ **Empty States** - Helpful messages when no data exists
- ✅ **Task Count Badges** - Visual indicators on employee cards

## 🔄 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

**Garvv B**
- GitHub: [@GarvvB](https://github.com/GarvvB)

## 🙏 Acknowledgments

- React Team for the amazing library
- Tailwind CSS for the utility-first approach
- Framer Motion for smooth animations
- Vite for the blazing-fast build tool

---

Track - 1: ProU Technology Frontend Web Application
