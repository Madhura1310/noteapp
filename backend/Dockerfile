# Step 1: Use Python base image
FROM python:3.10-slim

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy requirements and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Step 4: Copy backend code
COPY . .

# Step 5: Expose Flask port
EXPOSE 5000

# Step 6: Start Flask app
CMD ["python", "app.py"]
