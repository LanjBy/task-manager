@echo off
set JAVA_HOME=C:\Program Files\Microsoft\jdk-17.0.18+8
set PATH=%JAVA_HOME%\bin;%PATH%

echo Creating target directories...
if not exist target\classes mkdir target\classes
if not exist target\classes\com mkdir target\classes\com
if not exist target\classes\com\taskmanager mkdir target\classes\com\taskmanager
if not exist target\classes\com\taskmanager\model mkdir target\classes\com\taskmanager\model
if not exist target\classes\com\taskmanager\repository mkdir target\classes\com\taskmanager\repository
if not exist target\classes\com\taskmanager\service mkdir target\classes\com\taskmanager\service
if not exist target\classes\com\taskmanager\controller mkdir target\classes\com\taskmanager\controller

echo Compiling Java files...
"%JAVA_HOME%\bin\javac" -d target\classes -cp "lib\*" ^
    src\main\java\com\taskmanager\TaskManagerApplication.java ^
    src\main\java\com\taskmanager\model\Task.java ^
    src\main\java\com\taskmanager\model\TaskStatus.java ^
    src\main\java\com\taskmanager\model\Priority.java ^
    src\main\java\com\taskmanager\repository\TaskRepository.java ^
    src\main\java\com\taskmanager\service\TaskService.java ^
    src\main\java\com\taskmanager\controller\TaskController.java

if %ERRORLEVEL% neq 0 (
    echo Compilation failed!
    pause
    exit /b 1
)

echo Starting Spring Boot application...
"%JAVA_HOME%\bin\java" -cp "target\classes" com.taskmanager.TaskManagerApplication

pause
