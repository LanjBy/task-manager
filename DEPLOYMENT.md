# Deployment Guide

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Or use Chocolatey: `choco install git`
   - Or use Winget: `winget install Git.Git`

2. **Create GitHub Account** (if you don't have one):
   - Sign up at: https://github.com

## Step-by-Step Deployment

### 1. Initialize Git Repository
```bash
# Navigate to project root
cd C:\Users\Rita.S.Lanjinou\CascadeProjects\task-manager

# Initialize Git repository
git init

# Check Git status
git status
```

### 2. Create .gitignore File
```bash
# Create .gitignore file
echo "# Dependencies
node_modules/
target/
.mvn/
!.mvn/wrapper/maven-wrapper.jar

# IDE
.idea/
.vscode/
*.swp
*.swo

# Logs
*.log
logs/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build outputs
dist/
build/
*.jar
*.war

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db" > .gitignore
```

### 3. Add and Commit Files
```bash
# Add all files
git add .

# Check what will be committed
git status

# Initial commit
git commit -m "Initial commit: Task Manager full-stack application"
```

### 4. Create GitHub Repository
1. Go to https://github.com
2. Click "+" → "New repository"
3. Repository name: `task-manager`
4. Description: `Full-stack task management application with React and Spring Boot`
5. Choose **Public** or **Private**
6. **Don't** initialize with README (we already have one)
7. Click "Create repository"

### 5. Connect Local to Remote
```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git

# Push to GitHub
git push -u origin main
```

### 6. Verify Deployment
- Go to your GitHub repository
- Check that all files are uploaded
- Verify the README.md appears properly

## Additional Deployment Options

### Option 1: GitHub Pages (Frontend Only)
```bash
# In frontend directory
cd frontend

# Build for production
npm run build

# Deploy to GitHub Pages
# 1. Go to repository Settings → Pages
# 2. Source: Deploy from a branch
# 3. Branch: main / (root) or main / /docs
# 4. Save
```

### Option 2: Heroku (Full Stack)
```bash
# Install Heroku CLI
# Create Procfile in backend root
echo "web: java -jar target/task-manager-backend-0.0.1-SNAPSHOT.jar" > backend/Procfile

# Deploy to Heroku
heroku create your-app-name
git subtree push --prefix backend heroku main
```

### Option 3: Vercel (Frontend)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel --prod
```

### Option 4: Docker Deployment
```dockerfile
# Dockerfile for backend
FROM openjdk:17-jdk-slim
COPY target/task-manager-backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app.jar"]
```

## Environment Variables

Create `.env` files for different environments:

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8081/api
```

### Backend (.env)
```
SPRING_PROFILES_ACTIVE=prod
DATABASE_URL=your_production_database_url
```

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Task Manager

on:
  push:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    
    - name: Build Backend
      run: |
        cd backend
        ./mvnw clean compile
    
    - name: Test Backend
      run: |
        cd backend
        ./mvnw test
    
    - name: Set up Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Build Frontend
      run: |
        cd frontend
        npm ci
        npm run build
    
    - name: Run Frontend Tests
      run: |
        cd frontend
        npm test -- --coverage --watchAll=false
```

## Production Considerations

1. **Security**:
   - Use environment variables for sensitive data
   - Implement authentication/authorization
   - Use HTTPS in production

2. **Database**:
   - Replace H2 with PostgreSQL/MySQL for production
   - Set up proper database backups

3. **Performance**:
   - Implement caching
   - Use CDN for static assets
   - Optimize database queries

4. **Monitoring**:
   - Add logging and monitoring
   - Set up error tracking (Sentry, etc.)
   - Health check endpoints

## Troubleshooting

### Common Issues:
1. **Git not recognized**: Install Git or add to PATH
2. **Permission denied**: Check SSH keys or use HTTPS
3. **Large files**: Use Git LFS for large binaries
4. **Merge conflicts**: Resolve conflicts before pushing

### Useful Commands:
```bash
# Check remote
git remote -v

# Change remote URL
git remote set-url origin https://github.com/NEW_USERNAME/task-manager.git

# Force push (use carefully)
git push --force origin main

# Create and switch branches
git checkout -b feature/new-feature
git checkout main
git merge feature/new-feature
```

## Next Steps

1. Follow the steps above to deploy to GitHub
2. Choose a hosting platform based on your needs
3. Set up CI/CD for automated deployments
4. Configure monitoring and logging
5. Plan for scaling and maintenance
