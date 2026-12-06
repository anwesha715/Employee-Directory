# Farm Employee Directory – Assignment 3

A responsive React application for managing farm employee records.

## Features
- Add employee details
- Edit employee details
- Delete employee records (with confirmation)
- Search by employee name, employee ID, or department
- Display total employee count and filtered result count
- Filter employees by department
- Responsive layout for desktop and mobile
- React `useState`, event handling, and conditional rendering

## Employee fields
Name, Employee ID, Department Name, Gender, Phone Number, Local Address, Permanent Address.

## Run in VS Code

1. Extract the ZIP file.
2. Open the extracted `employee-directory-assignment` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
```

The production-ready website files will be created in the `dist` folder.

## GitHub repository
Create a new GitHub repository, then upload/push this project folder. Do not upload the `node_modules` folder.

## Deployment with Vercel
1. Push the project to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository.
4. Keep the framework preset as **Vite**.
5. Click **Deploy**.
6. Copy the deployed website URL for your assignment submission.

## Note
The app starts with three sample employee records so that the directory is not empty when you first run it. You can edit or delete them and add your own records. Data is held in React state and resets when the page is refreshed; backend/database storage was not part of the assignment requirements.
