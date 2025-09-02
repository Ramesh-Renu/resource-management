FROM nginx:1.24.0-alpine

WORKDIR /usr/share/nginx/html

COPY build/ .

WORKDIR /etc/nginx/conf.d

COPY server-conf/ .

EXPOSE 80

WORKDIR /

CMD ["nginx","-g","daemon off;"]