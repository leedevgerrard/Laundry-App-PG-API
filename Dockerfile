# Use an official node.js runtime as a parent image
FROM node:22-alpine

# Set the working directory in the container
WORKDIR /app

# Copy the packages files to the container
COPY package*.json .

# Install all the dependencies
RUN npm install

# Copy the rest of the code to the container
COPY . .

# Generate prisma client
# RUN npx prisma generate

# Expose the port of the container
EXPOSE 5001

# Define the command to run the application
CMD ["node", "./src/server.js"]