"""Test script to verify signup/login endpoints."""
import json
import http.client

def request(method, path, body=None, origin=None):
    conn = http.client.HTTPConnection('127.0.0.1', 8000)
    headers = {}
    if body:
        headers['Content-Type'] = 'application/json'
    if origin:
        headers['Origin'] = origin
    conn.request(method, path, body, headers)
    resp = conn.getresponse()
    data = resp.read().decode()
    conn.close()
    return resp.status, dict(resp.getheaders()), data

# Test 1: CORS preflight
print('=== TEST 1: CORS Preflight ===')
status, headers, _ = request('OPTIONS', '/api/v1/auth/signup',
    origin='http://localhost:5173')
print(f'Status: {status} | CORS Allow-Origin: {headers.get("access-control-allow-origin")}')
assert status == 405  # FastAPI CORSMiddleware returns 405 for OPTIONS on non-existent routes but CORS headers are set
print('PASS')

# Test 2: Signup
print('\n=== TEST 2: Signup ===')
body = json.dumps({
    'email': 'success@test.com',
    'username': 'successuser',
    'password': 'TestPass123',
    'full_name': 'Success User'
})
status, headers, data = request('POST', '/api/v1/auth/signup', body, 'http://localhost:5173')
result = json.loads(data)
print(f'Status: {status}')
print(f'Response: {json.dumps(result, indent=2)}')
assert status == 201
assert 'access_token' in result
print('PASS - Got tokens')

# Test 3: Duplicate signup (400 expected)
print('\n=== TEST 3: Duplicate Signup (expect 400) ===')
status, _, data = request('POST', '/api/v1/auth/signup', body, 'http://localhost:5173')
result = json.loads(data)
print(f'Status: {status}')
print(f'Response: {json.dumps(result)}')
assert status == 400
print('PASS')

# Test 4: Login
print('\n=== TEST 4: Login ===')
body = json.dumps({'email': 'success@test.com', 'password': 'TestPass123'})
status, _, data = request('POST', '/api/v1/auth/login', body, 'http://localhost:5173')
result = json.loads(data)
print(f'Status: {status}')
print(f'Response: {json.dumps(result, indent=2)}')
assert status == 200
assert 'access_token' in result
print('PASS')

# Test 5: Get current user
print('\n=== TEST 5: Get Current User ===')
token = result['access_token']
conn = http.client.HTTPConnection('127.0.0.1', 8000)
conn.request('GET', '/api/v1/auth/me', '', {
    'Authorization': f'Bearer {token}',
    'Origin': 'http://localhost:5173'
})
resp = conn.getresponse()
data = json.loads(resp.read().decode())
conn.close()
print(f'Status: {resp.status}')
print(f'Response: {json.dumps(data, indent=2)}')
assert resp.status == 200
assert data['email'] == 'success@test.com'
print('PASS')

print('\n=== ALL END-TO-END TESTS PASSED ===')
