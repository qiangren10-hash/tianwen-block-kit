@echo off
rem 天问Block 技能包启动器（Windows）
setlocal
set "DIR=%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 "%DIR%twen.py" %*
) else (
  python "%DIR%twen.py" %*
)