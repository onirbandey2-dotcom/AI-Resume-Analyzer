"""Test signup API endpoint."""
import urllib.request
import json

def test_signup():
    url = "http://127.0.0.1:8000/api/v1/auth/signup"
    data = json.dumps({
        "email": "finaltest@example.com",
        "username": "finaluser",
        "password": "StrongPass123",
        "full_name": "Final Test User"
    }).encode()
    
    req = urllib.request.Request(url, data=data, headers={
        "Content-Type": "application/json",
        "Origin": "http://localhost:5173"
    }, method="POST")
    
    try:
        with urllib.request.urlopen(req) as resp:
            result = json.loads(resp.read().decode())
            print(f"Status: {resp.status}")
            print(f"Response: {json.dumps(result, indent=2)}")
            if "access_token" in result:
                print("\nSUCCESS: Signup returned valid JWT tokens!")
                return True
    except urllib.error.HTTPError as e:
        print(f"Status: {e.code}")
        print(f"Error body: {e.read().decode()}")
    except Exception as e:
        print(f"Connection error: {e}")
    
    return False

if __name__ == "__main__":
    import time
    # Wait for server to be ready
    time.sleep(3)
    test_signup()
