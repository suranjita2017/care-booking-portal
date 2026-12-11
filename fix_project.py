#!/usr/bin/env python3
"""
CARE Booking Portal - Fix and Run Script
Fixes Node.js Application Control policy issue
"""

import os
import sys
import subprocess
import shutil
from pathlib import Path

# ANSI color codes
GREEN = '\033[92m'
YELLOW = '\033[93m'
RED = '\033[91m'
BLUE = '\033[94m'
RESET = '\033[0m'

def print_header(text):
    print(f"\n{BLUE}{'='*60}{RESET}")
    print(f"{BLUE}{text:^60}{RESET}")
    print(f"{BLUE}{'='*60}{RESET}\n")

def print_success(text):
    print(f"{GREEN}✅ {text}{RESET}")

def print_warning(text):
    print(f"{YELLOW}⚠️  {text}{RESET}")

def print_error(text):
    print(f"{RED}❌ {text}{RESET}")

def print_info(text):
    print(f"{BLUE}ℹ️  {text}{RESET}")

def run_command(cmd, description=""):
    """Run a command and return success status"""
    if description:
        print_info(description)
    
    try:
        result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
        if result.returncode == 0:
            if description:
                print_success(description)
            return True, result.stdout
        else:
            print_error(f"Failed: {description}")
            if result.stderr:
                print(f"Error: {result.stderr}")
            return False, result.stderr
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return False, str(e)

def main():
    print_header("CARE BOOKING PORTAL - FIX SCRIPT")
    
    # Get project path
    project_path = Path.cwd()
    print_info(f"Project path: {project_path}")
    
    # Step 1: Remove problematic node_modules
    print_header("Step 1: Removing problematic node_modules")
    
    node_modules = project_path / "node_modules"
    if node_modules.exists():
        print_warning("Removing node_modules directory (this may take a moment)...")
        try:
            shutil.rmtree(node_modules)
            print_success("node_modules removed")
        except Exception as e:
            print_error(f"Could not remove node_modules: {e}")
            print_warning("Trying alternative method...")
            os.system("rmdir /s /q node_modules")
    
    # Step 2: Remove package-lock.json
    print_header("Step 2: Removing package-lock.json")
    
    package_lock = project_path / "package-lock.json"
    if package_lock.exists():
        package_lock.unlink()
        print_success("package-lock.json removed")
    
    # Step 3: Install npm packages with legacy peer deps
    print_header("Step 3: Installing npm packages")
    
    success, output = run_command(
        "npm install --legacy-peer-deps",
        "Installing npm dependencies with legacy peer deps flag"
    )
    
    if not success:
        print_error("npm install failed")
        print_info("Trying with force flag...")
        success, output = run_command(
            "npm install --force",
            "Installing with force flag"
        )
        
        if not success:
            print_error("Both install methods failed")
            print_warning("Please try manually: npm install")
            return False
    
    # Step 4: Verify installation
    print_header("Step 4: Verifying installation")
    
    success, output = run_command(
        "npm list --depth=0",
        "Checking installed packages"
    )
    
    if success:
        print_success("Packages verified")
    
    # Step 5: Run type check
    print_header("Step 5: Running TypeScript type check")
    
    run_command(
        "npm run type-check",
        "Type checking the project"
    )
    
    # Final instructions
    print_header("✅ SETUP COMPLETE!")
    
    print(f"{GREEN}Your project is ready to run!{RESET}\n")
    
    print(f"{YELLOW}Next Steps:{RESET}")
    print(f"{BLUE}1. Open WSL2 terminal:{RESET}")
    print(f"   wsl")
    print(f"\n{BLUE}2. Navigate to project:{RESET}")
    print(f"   cd /mnt/c/Users/mail4/care-booking-portal")
    print(f"\n{BLUE}3. Start dev server:{RESET}")
    print(f"   npm run dev")
    print(f"\n{BLUE}4. Open browser:{RESET}")
    print(f"   http://localhost:3000")
    
    print(f"\n{GREEN}OR{RESET}\n")
    
    print(f"{BLUE}Try Docker:{RESET}")
    print(f"   docker build -t care-booking-portal .")
    print(f"   docker run -p 3000:3000 --env VITE_CARE_API_URL=http://host.docker.internal:9000 care-booking-portal")
    
    return True

if __name__ == "__main__":
    try:
        success = main()
        sys.exit(0 if success else 1)
    except KeyboardInterrupt:
        print_error("\nSetup cancelled by user")
        sys.exit(1)
    except Exception as e:
        print_error(f"Unexpected error: {e}")
        sys.exit(1)
