FROM node:20-alpine

WORKDIR /app

# Install dependencies first (cache-friendly)
COPY package.json package-lock.json ./
RUN npm ci

# Copy app source
COPY . .

# Set DATABASE_URL build arg
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

# Generate Prisma client (inside Linux)
RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "run", "dev"]