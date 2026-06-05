FROM node:20-bullseye

WORKDIR /app

COPY package.json package-lock.json* ./
COPY prisma ./prisma
COPY tsconfig.json .

RUN apt-get update -y \
	&& apt-get install -y --no-install-recommends openssl ca-certificates wget \
	&& rm -rf /var/lib/apt/lists/* \
	&& (dpkg -s libssl1.1 >/dev/null 2>&1 || (wget -qO /tmp/libssl1.1.deb https://snapshot.debian.org/archive/debian/20220324T000000Z/pool/main/o/openssl1.1/libssl1.1_1.1.1n-0+deb11u5_amd64.deb && dpkg -i /tmp/libssl1.1.deb || true)) \
	&& npm install

COPY . .
RUN npm run build

EXPOSE 4000

CMD ["node", "dist/index.js"]
