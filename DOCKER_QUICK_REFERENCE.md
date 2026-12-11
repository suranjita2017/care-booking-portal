# 🐳 DOCKER QUICK REFERENCE

## Your App is Running!

**Open in browser:** http://localhost:3000

---

## Essential Commands

### View Container Status
```bash
docker ps | findstr booking-portal
```

### View Live Logs
```bash
docker logs -f booking-portal
```

### Stop the App
```bash
docker stop booking-portal
```

### Start the App Again
```bash
docker start booking-portal
```

### Restart the App
```bash
docker restart booking-portal
```

### Remove Container (permanently)
```bash
docker rm booking-portal
docker rmi care-booking-portal
```

### Access Container Shell
```bash
docker exec -it booking-portal sh
```

---

## Rebuild If You Made Changes

If you modified source code:

```bash
# Stop and remove old container
docker stop booking-portal
docker rm booking-portal

# Rebuild image
docker build -t care-booking-portal .

# Run new container
docker run -d -p 3000:3000 \\
  --env VITE_CARE_API_URL=http://host.docker.internal:9000 \\
  --name booking-portal \\
  care-booking-portal
```

---

## Troubleshooting

### App won't load
1. Check container is running: `docker ps | findstr booking-portal`
2. View logs: `docker logs booking-portal`
3. Check backend is running: `docker ps | findstr care-backend`

### Port 3000 already in use
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

### Cannot connect to backend
1. Check backend container: `docker ps | findstr care-backend`
2. Start backend if needed: `cd C:\Users\mail4\work\care && docker-compose up -d`
3. Test backend: `curl http://127.0.0.1:9000/api/v1/`

### Container keeps restarting
```bash
# View detailed logs
docker logs booking-portal

# Check health
docker ps --no-trunc | findstr booking-portal
```

---

## Full Docker Commands Explained

| Command | What it does |
|---------|------------|
| `docker build -t care-booking-portal .` | Build Docker image from Dockerfile |
| `docker run -d -p 3000:3000 --name booking-portal care-booking-portal` | Run container in background |
| `docker ps` | List running containers |
| `docker logs booking-portal` | View container output |
| `docker logs -f booking-portal` | View live logs (Ctrl+C to exit) |
| `docker stop booking-portal` | Stop running container |
| `docker start booking-portal` | Start stopped container |
| `docker restart booking-portal` | Restart container |
| `docker rm booking-portal` | Delete container |
| `docker rmi care-booking-portal` | Delete image |
| `docker exec -it booking-portal sh` | Access container shell |
| `docker inspect booking-portal` | View container details |
| `docker stats booking-portal` | View resource usage |

---

## Check Everything is Working

```bash
# 1. Container running?
docker ps | findstr booking-portal
# Should show: booking-portal ... (Healthy)

# 2. App loads?
curl http://localhost:3000
# Should show: HTML response

# 3. Backend accessible?
curl http://127.0.0.1:9000/api/v1/
# Should show: API response or error (not connection refused)

# 4. View logs
docker logs booking-portal
# Should show: "npm run dev" and "Local: http://localhost:3000"
```

---

## If Everything Works

1. Open http://localhost:3000
2. Fill in patient details
3. Select a date
4. Choose a time slot
5. Book an appointment!

---

## Need More Help?

- **View logs**: `docker logs -f booking-portal`
- **Stop everything**: `docker stop booking-portal && docker stop care-backend-1`
- **Start fresh**: `docker restart booking-portal`

Enjoy your CARE Booking Portal! 🎉
