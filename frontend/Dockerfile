# Step 1: Use Node.js base image
FROM node:18-alpine AS builder

# Step 2: Set working directory
WORKDIR /run

# Step 3: Copy package.json and install deps
COPY package*.json ./
RUN npm install

# Step 4: Copy all frontend code
COPY . .

# Step 5: Build the Next.js app
RUN npm run build

# Step 6: Run with optimized image
FROM node:18-alpine

WORKDIR /run

COPY --from=builder /app ./

EXPOSE 3000

CMD ["npm", "start"]
