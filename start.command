#!/bin/bash
# 雙擊啟動遊戲（Mac）
cd "$(dirname "$0")" || exit 1
(sleep 1; open "http://localhost:8765") &
python3 -m http.server 8765 --bind 127.0.0.1
