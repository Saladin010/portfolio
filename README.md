# Portfolio Website - Salah Eldin

A modern, responsive portfolio website featuring a fixed sidebar navigation and animated hero section with typing effect.

## Features

### Sidebar Navigation
- **Desktop**: Fixed 300px sidebar on the left with profile image, social icons, and navigation menu
- **Mobile**: Top navbar with hamburger menu and slide-in drawer from the right
- **Active Section Detection**: Automatically highlights the current section using Intersection Observer
- **Smooth Scroll**: Click navigation items to smoothly scroll to sections

### Hero Section
- **Full-Screen Layout**: Eye-catching hero section with dark background
- **Typing Animation**: Character-by-character typing effect rotating through professional titles
- **Animated Cursor**: Blinking cursor effect
- **Fade-in Animations**: Smooth entrance animations for content
- **Scroll Indicator**: Animated arrow pointing down

### About Section
- **Two-Column Layout**: Profile image and personal information
- **Grayscale Hover**: Image transitions from grayscale to color on hover
- **Info Grid**: 6 personal information items with icons

### Skills Section
- **Animated Progress Bars**: 10 skills with gradient-filled progress bars
- **Scroll Trigger**: Animations trigger when section enters viewport
- **Hover Effects**: Glow and scale effects

### Resume Section
- **Tabbed Navigation**: 3 tabs (Summary, Education, Professional Experience)
- **Timeline Layout**: Visual timeline with dots, lines, and year badges
- **Smooth Transitions**: Tab content fades in/out smoothly

### Projects Section
- **Filter Buttons**: Filter projects by category
- **Project Cards**: 2 detailed project cards with features and tech stack
- **Hover Effects**: Cards lift and glow on hover

### Contact Section
- **Contact Form**: Functional form with validation
- **Contact Info**: Email, phone, and location cards with icons
- **Animations**: Fade-in from left and right

### Footer
- **Social Links**: LinkedIn, GitHub, Email with hover effects
- **Copyright**: Professional footer with attribution

### Back to Top Button ✨
- **Scroll Detection**: Appears after scrolling 300px
- **Smooth Scroll**: Returns to top with smooth animation
- **Responsive**: Adjusts size on mobile devices

### Design
- **Color Scheme**: Dark theme with accent color (#18d26e)
- **Typography**: Poppins font from Google Fonts
- **Responsive**: Fully responsive design for all screen sizes
- **Smooth Transitions**: 0.3s transitions on all hover effects

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Installation

Since PowerShell script execution is disabled on your system, you'll need to install dependencies using one of these methods:

### Method 1: Using CMD (Command Prompt)
1. Open Command Prompt (cmd.exe)
2. Navigate to the project directory:
   ```cmd
   cd "c:\Users\ZALL\Desktop\New folder (2)"
   ```
3. Install dependencies:
   ```cmd
   npm install
   ```
4. Start the development server:
   ```cmd
   npm run dev
   ```

### Method 2: Enable PowerShell Scripts (Admin Required)
1. Open PowerShell as Administrator
2. Run:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Then you can use npm/npx normally in PowerShell

## Usage

After installation, the development server will start at `http://localhost:5173`

### Customization

**Update Profile Information** in `src/components/Sidebar.jsx`:
- Replace placeholder image URL with your actual profile photo
- Update name and job title
- Update social media links

**Modify Typing Words** in `src/components/Hero.jsx`:
```javascript
const words = [
  'Backend .NET Developer',
  'Team Leader',
  'API Specialist',
  'Problem Solver',
];
```

**Add Content** to sections in `src/App.jsx`:
- About
- Skills
- Resume
- Projects
- Contact

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx      # Navigation sidebar component
│   │   └── Hero.jsx          # Hero section with typing animation
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles and animations
├── index.html                # HTML template
├── tailwind.config.js        # Tailwind configuration
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies and scripts
```

## Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## License

MIT
