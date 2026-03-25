@echo off
echo Setting JAVA_HOME...
set JAVA_HOME=C:\Program Files\Microsoft\jdk-17.0.18+8

echo Compiling Java files...
mkdir target\classes 2>nul
"%JAVA_HOME%\bin\javac" -d target\classes -cp "lib\*" src\main\java\com\taskmanager\*.java src\main\java\com\taskmanager\model\*.java src\main\java\com\taskmanager\repository\*.java src\main\java\com\taskmanager\service\*.java src\main\java\com\taskmanager\controller\*.java

echo Starting Spring Boot application...
"%JAVA_HOME%\bin\java" -cp "target\classes;lib\*" com.taskmanager.TaskManagerApplication

pause
