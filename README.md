# Task Manager

A full-stack task management web application with React frontend and Spring Boot backend.

## Tech Stack

### Backend
- **Spring Boot** 3.2.5
- **Java** 17+
- **Maven** for build management
- **H2 Database** (in-memory)
- **JPA/Hibernate** for data persistence
- **REST API** with JSON

### Frontend
- **React** 18 with TypeScript
- **Vite** as build tool
- **TailwindCSS** for styling
- **Axios** for HTTP requests

## Features

- ✅ **Create Tasks**: Add new tasks with title, description, status, and priority
- ✅ **Read Tasks**: View all tasks with filtering by status
- ✅ **Update Tasks**: Edit task details and change status
- ✅ **Delete Tasks**: Remove tasks with confirmation
- ✅ **Task Statistics**: Dashboard showing task counts by status
- ✅ **Status Management**: Quick status changes from task list
- ✅ **Responsive Design**: Works on desktop and mobile devices

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/tasks/status/{status}` - Get tasks by status
- `GET /api/tasks/search?title={title}` - Search tasks by title

## Getting Started

### Quick Demo (No Installation Required)

1. Open the demo file directly in your browser:
   ```
   file:///path/to/task-manager/demo.html
   ```
   
   This demo uses mock data and doesn't require any backend setup.

### Prerequisites for Full Version
- Java 17 or higher
- Node.js and npm
- Maven

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

3. Access H2 Database Console:
   - URL: `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:taskdb`
   - Username: `sa`
   - Password: (leave empty)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Click "Create Task" to add a new task
3. Use the filter buttons to view tasks by status
4. Click "Edit" to modify task details
5. Use the dropdown to quickly change task status
6. Click "Delete" to remove tasks

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/taskmanager/
│   │   │   │   ├── controller/
│   │   │   │   ├── model/
│   │   │   │   ├── repository/
│   │   │   │   ├── service/
│   │   │   │   └── TaskManagerApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
└── README.md
```

## Data Model

### Task Entity
- `id`: Long (auto-generated)
- `title`: String (required)
- `description`: Text (optional)
- `status`: Enum (TODO, IN_PROGRESS, COMPLETED)
- `priority`: Enum (LOW, MEDIUM, HIGH)
- `createdAt`: LocalDateTime
- `updatedAt`: LocalDateTime

## Development

### Backend Development
- Run tests: `mvn test`
- Build: `mvn clean package`
- The application includes Spring Boot DevTools for hot reloading

### Frontend Development
- Development server: `npm run dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`
- Lint code: `npm run lint`

## Future Enhancements

- User authentication and authorization
- Task categories and tags
- Due dates and reminders
- Task assignments to users
- File attachments
- Real-time updates with WebSockets
- Export tasks to CSV/PDF
- Dark mode support
- Mobile app version

## License

This project is licensed under the MIT License.
