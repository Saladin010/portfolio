# Installation Instructions

Due to PowerShell execution policy restrictions on your system, please follow these steps:

## Option 1: Use Command Prompt (Recommended)

1. Press `Win + R`, type `cmd`, and press Enter
2. Navigate to the project:
   ```
   cd "c:\Users\ZALL\Desktop\New folder (2)"
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm run dev
   ```

## Option 2: Enable PowerShell Scripts

1. Open PowerShell as Administrator (Right-click PowerShell → Run as Administrator)
2. Run this command:
   ```
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter
4. Close and reopen PowerShell normally
5. Navigate to the project and run:
   ```
   npm install
   npm run dev
   ```

## After Installation

The development server will start at: **http://localhost:5173**

Open this URL in your browser to see your portfolio!
