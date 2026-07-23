@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动愈见山水健康平台...
start http://localhost:3000
npm run dev
pause
