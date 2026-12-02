# Define a imagem base: Node.js 22 com Alpine Linux (imagem leve).
FROM node:22-alpine

# Define o ambiente como produção.
ENV NODE_ENV=production

# Define o diretório de trabalho dentro do container.
WORKDIR /app

# Copia os arquivos package.json e package-lock.json para dentro do container.
COPY package*.json ./

# Instala as dependências, ignorando aquelas utilizadas apenas no desenvolvimento.
RUN npm install --omit=dev

# Copia a pasta src da máquina local para dentro do container.
COPY src ./src

# Documenta que a aplicação utiliza a porta 3000.
EXPOSE 3000

# Define o usuário node para executar a aplicação sem utilizar root.
USER node

# Define o comando que será executado quando o container iniciar.
CMD ["node", "src/server.js"]