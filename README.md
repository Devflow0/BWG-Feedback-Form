# BWG Feedback Form

A sleek, modern feedback collection application built for the Bolton White Group. This application allows guests to easily submit their experiences while providing administrators with a powerful dashboard to analyze and manage the feedback.

## Features

- **Guest Feedback Portal**: A split-screen design featuring a dynamic image slideshow alongside a user-friendly feedback form.
- **Admin Dashboard**: A secure area for administrators to view feedback statistics, average ratings, and recent submissions.
- **Local Database**: Utilizes SQLite for lightweight, fast, and reliable data storage.
- **Data Export & Visualization**: Built-in support for CSV/Excel exports and Chart.js data visualization.
- **Responsive Design**: Built with Next.js and custom CSS for a premium look and feel across all devices.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Database**: [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)
- **Styling**: Custom CSS with [Lucide React](https://lucide.dev/) for icons
- **Authentication**: `bcrypt` for secure admin access
- **Charts**: `chart.js` and `react-chartjs-2`

## Getting Started

First, install the dependencies (if you haven't already):

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the guest feedback portal. 
The admin dashboard is accessible at `/admin`.
