# Utilizando imagem oficial do Postgres (Exigência do CP)
FROM postgres:15-alpine

# Define o fuso horário (opcional, bom para logs)
ENV TZ=America/Sao_Paulo

# Copia o script SQL para a pasta de inicialização automática do Postgres
COPY init.sql /docker-entrypoint-initdb.d/
