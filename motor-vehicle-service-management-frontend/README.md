# Motor Vehicle Service and Repair Management System

## Project Information

| Detail | Information |
|---|---|
| **Student Name** | Luqman NKUNDIMANA |
| **Student ID** | 21967 |
| **Institution** | Adventist University of Central Africa (AUCA) |
| **Course** | INSY 8322 – Web Technology and Internet |
| **Project** | Motor Vehicle Service and Repair Management System |
| **Frontend Name** | MotorCare |
| **Academic Year** | 2026–2027 |

## 1. Project Overview

MotorCare is a web-based Motor Vehicle Service and Repair Management System developed to help a vehicle service workshop manage its daily operations.

The application allows users to manage vehicle owners, registered vehicles, mechanics, repair jobs, spare parts, and repair reports through a centralized interface.

The frontend is developed using React and communicates with a separate Spring Boot backend through REST APIs using Axios. PostgreSQL is used as the database.

The overall application architecture is:

**React Frontend → Spring Boot REST API → PostgreSQL Database**

## 2. Project Repositories

- **Frontend Repository:** https://github.com/Luqman011/motor-vehicle-service-management-frontend
- **Backend Repository:** https://github.com/Luqman011/motor-service-management-backend

The frontend and backend are maintained as separate projects.

## 3. Technologies Used

### Frontend

- React 19
- Vite
- JavaScript
- React Router DOM
- Axios
- CSS

### Backend

- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- PostgreSQL
- Maven

### Development Tools

- Visual Studio Code
- IntelliJ IDEA
- Postman
- Git and GitHub
- npm

## 4. Application Modules

The application contains the following modules:

| Module | Functionality |
|---|---|
| Dashboard | Workshop overview |
| Owners | Register, view, update, and delete vehicle owners; pagination |
| Vehicles | Register, view, update, and delete vehicles; filter vehicles by owner |
| Mechanics | Register, view, update, and delete mechanics |
| Spare Parts | Register, view, update, and delete spare parts; filter by repair job |
| Repair Jobs | View repair jobs and filter them by status |
| Reports | View and manage repair reports |

The application uses React Router for navigation between modules.

## 5. Frontend Project Structure

The frontend follows a component-based structure:

```text
motor-vehicle-service-management-frontend/
│
├── public/
├── src/
│   ├── components/
│   │   ├── MainLayout.jsx
│   │   └── Sidebar.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Owners.jsx
│   │   ├── Vehicles.jsx
│   │   ├── Mechanics.jsx
│   │   ├── SpareParts.jsx
│   │   ├── RepairJobs.jsx
│   │   └── Reports.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── ownerService.js
│   │   ├── vehicleService.js
│   │   ├── mechanicService.js
│   │   ├── sparePartService.js
│   │   ├── repairJobService.js
│   │   ├── repairReportService.js
│   │   └── dashboardService.js
│   │
│   ├── styles/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

## 6. Backend API Configuration

The frontend communicates with the backend through the following API base URL:

```text
http://localhost:8080/api
```

The Axios instance is configured centrally in:

```text
src/services/api.js
```

Individual service files contain the API functions used by the corresponding React pages.

## 7. How to Run the Application

### Prerequisites

Ensure the following are installed:

- Java 21
- Node.js and npm
- PostgreSQL
- Git

### Step 1: Start PostgreSQL

Start the PostgreSQL database service and ensure the backend database is available.

Confirm that the database connection details in the backend's `application.properties` file are correct.

### Step 2: Start the Backend

Clone the backend repository:

```bash
git clone https://github.com/Luqman011/motor-service-management-backend.git
```

Navigate into the backend project:

```bash
cd motor-service-management-backend
```

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

The backend will be available at:

```text
http://localhost:8080
```

### Step 3: Start the Frontend

Clone the frontend repository:

```bash
git clone https://github.com/Luqman011/motor-vehicle-service-management-frontend.git
```

Navigate into the project directory:

```bash
cd motor-vehicle-service-management-frontend
```

Install the dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

Ensure PostgreSQL and the Spring Boot backend are running before using the frontend.

## 8. Testing

The backend REST endpoints can be tested independently using Postman.

The frontend retrieves and updates application data through Axios service functions. Operations are performed against the backend rather than relying on hard-coded business records.

The application should be tested for:

- Retrieving records from the backend.
- Registering new records.
- Updating existing records.
- Deleting records.
- Filtering records.
- Displaying backend success and error messages.
- Navigating between application modules.

## 9. Version Control

Git and GitHub are used to manage the source code.

The frontend and backend are maintained in separate repositories to keep the application layers independent and organized.

Only the source code and required project files should be committed. The `node_modules` directory should not be pushed to GitHub.

## 10. Conclusion

MotorCare provides a centralized interface for managing vehicle service and repair workshop operations. The project demonstrates the integration of a React frontend with a Spring Boot REST API and PostgreSQL database.

The application applies component-based development, client-side routing, Axios API communication, and structured service files to support maintainable frontend development.

---

**Developed by:** Luqman NKUNDIMANA  
**Student ID:** 21967  
**Course:** INSY 8322 – Web Technology and Internet  
**Institution:** Adventist University of Central Africa (AUCA)
