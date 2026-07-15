FROM cypress/included:13.15.0

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

ENTRYPOINT ["npm"]
CMD ["test"]
