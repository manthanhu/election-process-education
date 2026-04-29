FROM nginx:alpine

# Cloud Run requires listening on port 8080 by default
RUN sed -i 's/listen  *80;/listen 8080;/g' /etc/nginx/conf.d/default.conf

# Copy the static web files
COPY index.html config.js README.md /usr/share/nginx/html/

EXPOSE 8080
