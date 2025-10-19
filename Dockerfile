FROM nodered/node-red:latest

# Set working directory
WORKDIR /data

# Copy your custom settings
COPY settings.js .

# Copy your custom UI assets
COPY ui/logo.png /usr/src/node-red/public/icons/
COPY ui/favicon.ico /usr/src/node-red/public/
COPY ui/style.css /usr/src/node-red/public/

# Copy your custom nodes
COPY custom-nodes/ /data/nodes/

# Install custom nodes
RUN cd /data/nodes/optimusdb-query && npm install --production

# Optional: preinstall dependencies globally
RUN npm install --save lodash axios

# Expose default port
EXPOSE 1880

# Start Node-RED
CMD ["npm", "start", "--", "--userDir", "/data"]