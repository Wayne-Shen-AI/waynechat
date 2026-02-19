#!/bin/bash

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查依赖
check_dependencies() {
    echo -e "${BLUE}🔍 Checking dependencies...${NC}"

    if ! command -v python3 &> /dev/null; then
        echo -e "${RED}❌ Python3 not found${NC}"
        exit 1
    fi

    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js not found${NC}"
        exit 1
    fi

    echo -e "${GREEN}✅ Dependencies OK${NC}"
}

# 安装后端依赖
setup_backend() {
    echo -e "${BLUE}📦 Setting up backend...${NC}"
    cd backend

    if [ ! -d "venv" ]; then
        python3 -m venv venv
    fi

    source venv/bin/activate
    pip install -r requirements.txt > /dev/null 2>&1
    cd ..
    echo -e "${GREEN}✅ Backend setup complete${NC}"
}

# 安装前端依赖
setup_frontend() {
    echo -e "${BLUE}📦 Setting up frontend...${NC}"
    cd frontend

    if [ ! -d "node_modules" ]; then
        npm install > /dev/null 2>&1
    fi

    cd ..
    echo -e "${GREEN}✅ Frontend setup complete${NC}"
}

# 启动后端
start_backend() {
    echo -e "${BLUE}🚀 Starting backend...${NC}"
    cd backend
    source venv/bin/activate
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
    BACKEND_PID=$!
    cd ..
}

# 启动前端
start_frontend() {
    echo -e "${BLUE}🚀 Starting frontend...${NC}"
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    cd ..
}

# 清理进程
cleanup() {
    echo -e "\n${RED}🛑 Shutting down...${NC}"
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# 主流程
echo -e "${GREEN}╔════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   WeChat-Bridge-Web MVP Starter        ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════╝${NC}"
echo ""

check_dependencies
setup_backend
setup_frontend

echo ""
start_backend
sleep 2
start_frontend

echo ""
echo -e "${GREEN}✅ WeChat-Bridge-Web is running!${NC}"
echo ""
echo -e "${BLUE}📱 Frontend:${NC} http://localhost:3000"
echo -e "${BLUE}🔧 Backend API:${NC} http://localhost:8000"
echo -e "${BLUE}📚 API Docs:${NC} http://localhost:8000/docs"
echo ""
echo -e "${RED}Press Ctrl+C to stop${NC}"
echo ""

wait
