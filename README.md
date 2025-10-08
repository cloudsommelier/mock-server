# Mock Server

A simple Express.js mock server for testing and development purposes.

## Overview

This project provides a basic HTTP server with two endpoints that can be used for testing API integrations, mocking external services, or development purposes.

## Features

- Simple Express.js server
- Two REST endpoints (GET and POST)
- JSON response format
- Timestamp tracking
- Request body logging for POST requests

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Starting the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### Available Endpoints

#### GET /mockserver/test
Returns a JSON response with server information.

**Example:**
```bash
curl http://localhost:3000/mockserver/test
```

**Response:**
```json
{
  "message": "GET endpoint working",
  "timeStamp": "2024-01-15T10:30:00.000Z",
  "method": "GET",
  "path": "/mockserver/test"
}
```

#### POST /mockserver/dummy
Accepts JSON data and returns a response with the received data.

**Example:**
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"test": "data", "number": 123}' \
  http://localhost:3000/mockserver/dummy
```

**Response:**
```json
{
  "message": "POST endpoint working",
  "timeStamp": "2024-01-15T10:30:00.000Z",
  "method": "POST",
  "path": "/mockserver/dummy",
  "receivedData": {
    "test": "data",
    "number": 123
  }
}
```

## Accessing from Docker Containers

To reach this server from a Docker container running on your host machine, use one of the following methods:

### Option 1: host.docker.internal (Recommended for Docker Desktop)

If you're using Docker Desktop, use the special hostname:

```
http://host.docker.internal:3000/mockserver/test
http://host.docker.internal:3000/mockserver/dummy
```

### Option 2: Host Network Mode

Run your Docker container with host networking:

```bash
docker run --network host your-image
```

Then access using:
```
http://localhost:3000/mockserver/test
http://localhost:3000/mockserver/dummy
```

### Option 3: Host IP Address

Find your host machine's IP address and use it directly:

```bash
# Find your IP address
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Then use:
```
http://YOUR_HOST_IP:3000/mockserver/test
http://YOUR_HOST_IP:3000/mockserver/dummy
```

### Option 4: Docker Compose

If using Docker Compose, add this to your `docker-compose.yml`:

```yaml
services:
  your-service:
    image: your-image
    extra_hosts:
      - "host.docker.internal:host-gateway"
```

## Important Notes

- **Content-Type Header**: When making POST requests, ensure you include `Content-Type: application/json` header
- **Firewall**: Make sure your host machine's firewall allows connections on port 3000
- **Docker Desktop vs Docker Engine**: `host.docker.internal` works with Docker Desktop but not with Docker Engine on Linux

## Development

The server uses ES modules (`"type": "module"` in package.json) and includes:
- Express.js for the HTTP server
- JSON body parsing middleware
- Basic error handling

## License

UNLICENSED
