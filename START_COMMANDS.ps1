# CARE Booking Portal - PowerShell Start Commands

# ============================================
# START THE APP
# ============================================
# Copy and paste ONE of these commands:

# Option 1: If container already exists
docker start booking-portal

# Option 2: If you need to rebuild
docker stop booking-portal; docker rm booking-portal; docker build -t care-booking-portal .; docker run -d -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 --name booking-portal care-booking-portal

# ============================================
# CHECK IF IT'S RUNNING
# ============================================
docker ps | findstr booking-portal

# ============================================
# OPEN IN BROWSER
# ============================================
# http://localhost:3000

# ============================================
# USEFUL COMMANDS
# ============================================

# Stop the app
# docker stop booking-portal

# Restart the app
# docker restart booking-portal

# View logs (live)
# docker logs -f booking-portal

# View logs (last 50 lines)
# docker logs --tail 50 booking-portal

# Remove container
# docker rm booking-portal

# Remove image
# docker rmi care-booking-portal
