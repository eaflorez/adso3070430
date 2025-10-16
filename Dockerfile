# Usamos una imagen oficial de PHP con Apache
FROM php:8.2-apache

# Instalamos extensiones necesarias para MySQL
RUN docker-php-ext-install mysqli pdo pdo_mysql

# Copiamos el código de tu proyecto dentro del contenedor
COPY . /var/www/html/

# Exponemos el puerto 80 para que Render pueda servir la app
EXPOSE 80
