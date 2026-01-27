FROM node:20-alpine

WORKDIR /app

# Install deps
COPY package.json package-lock.json ./
RUN npm ci

# Copy prisma schema only
COPY prisma ./prisma

# Set dummy DATABASE_URL for generation
ENV DATABASE_URL="postgresql://user:pass@localhost:5432/db"

# Generate Prisma Client
RUN npx prisma generate

# Copy the rest of the app
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
