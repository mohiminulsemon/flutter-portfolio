@echo off
title Opening in VS Code...
echo  Opening portfolio in VS Code...
code .
if %errorlevel% neq 0 (
    echo.
    echo  [ERROR] Could not open VS Code.
    echo  Make sure VS Code is installed and the 'code' command is in PATH.
    echo  In VS Code: press Ctrl+Shift+P, type "Shell Command: Install 'code' command in PATH"
    pause
)
