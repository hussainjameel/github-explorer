
# 1. Use Node.js 24 as the base image
FROM node:24-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files into the container
COPY package*.json ./

# 4. Install project dependencies
RUN npm ci

# 5. Copy the rest of the project into the container
COPY . .

# 6. Build the production application
RUN npm run build

# 7. Set the application port
ENV PORT=3000

# 8. Document the port used by the application
EXPOSE 3000

# 9. Start the application
CMD ["npm", "start"]
