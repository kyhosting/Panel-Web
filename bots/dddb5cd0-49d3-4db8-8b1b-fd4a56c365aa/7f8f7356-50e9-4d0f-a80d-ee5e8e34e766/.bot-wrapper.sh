#!/bin/bash
set -e
echo "[V2-Wrapper] Installing Python dependencies..."
python3 -m pip install --upgrade pip -q 2>/dev/null || true
python3 -m pip install --user python-telegram-bot==20.7 -q 2>/dev/null || true
python3 -m pip install --user vobject==0.9.6.1 pandas==2.0.3 openpyxl==3.1.2 python-dateutil==2.8.2 -q 2>/dev/null || true
echo "[V2-Wrapper] Running bot with entry point: main.py"
export BOT_TOKEN="8429453536:AAFAobtVPrBJm5ffs1kMMwiKfUACSL6M3nk"
export TELEGRAM_BOT_TOKEN="8429453536:AAFAobtVPrBJm5ffs1kMMwiKfUACSL6M3nk"
python3 "main.py"
