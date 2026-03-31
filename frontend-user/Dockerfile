# ============================================
# MobileShop H5 - 多阶段构建
# ============================================

# Stage 1: 构建阶段
FROM node:16-alpine AS builder

WORKDIR /app

# 复制依赖文件
COPY package*.json ./

# 安装依赖（使用国内镜像加速）
RUN npm install --registry=https://registry.npmmirror.com

# 复制源码
COPY . .

# 构建生产版本
RUN npm run build

# ============================================
# Stage 2: 生产阶段
FROM nginx:alpine AS production

# 安装curl用于健康检查
RUN apk add --no-cache curl

# 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制nginx配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 创建启动脚本
RUN echo '#!/bin/sh' > /start.sh && \
    echo 'echo ""' >> /start.sh && \
    echo 'echo "╔════════════════════════════════════════════════════════╗"' >> /start.sh && \
    echo 'echo "║                                                        ║"' >> /start.sh && \
    echo 'echo "║   ███╗   ███╗ ██████╗ ██████╗ ██╗██╗     ███████╗     ║"' >> /start.sh && \
    echo 'echo "║   ████╗ ████║██╔═══██╗██╔══██╗██║██║     ██╔════╝     ║"' >> /start.sh && \
    echo 'echo "║   ██╔████╔██║██║   ██║██████╔╝██║██║     █████╗       ║"' >> /start.sh && \
    echo 'echo "║   ██║╚██╔╝██║██║   ██║██╔══██╗██║██║     ██╔══╝       ║"' >> /start.sh && \
    echo 'echo "║   ██║ ╚═╝ ██║╚██████╔╝██████╔╝██║███████╗███████╗     ║"' >> /start.sh && \
    echo 'echo "║   ╚═╝     ╚═╝ ╚═════╝ ╚═════╝ ╚═╝╚══════╝╚══════╝     ║"' >> /start.sh && \
    echo 'echo "║                     SHOP                              ║"' >> /start.sh && \
    echo 'echo "║                                                        ║"' >> /start.sh && \
    echo 'echo "╠════════════════════════════════════════════════════════╣"' >> /start.sh && \
    echo 'echo "║                                                        ║"' >> /start.sh && \
    echo 'echo "║   [Startup Success]                                   ║"' >> /start.sh && \
    echo 'echo "║                                                        ║"' >> /start.sh && \
    echo 'echo "║   Frontend:  http://localhost:8080                    ║"' >> /start.sh && \
    echo 'echo "║                                                        ║"' >> /start.sh && \
    echo 'echo "║   Test Account:                                       ║"' >> /start.sh && \
    echo 'echo "║     - Username: 13800138000                           ║"' >> /start.sh && \
    echo 'echo "║     - Password: 123456                                ║"' >> /start.sh && \
    echo 'echo "║                                                        ║"' >> /start.sh && \
    echo 'echo "╚════════════════════════════════════════════════════════╝"' >> /start.sh && \
    echo 'echo ""' >> /start.sh && \
    echo 'nginx -g "daemon off;"' >> /start.sh && \
    chmod +x /start.sh

# 暴露端口
EXPOSE 80

# 启动
CMD ["/start.sh"]
