#!/usr/bin/env python3
import requests
import json
import time

BASE_URL = "http://localhost:5000/api"

# Test results
results = {
    "test_1_server": False,
    "test_2_admin_login": False,
    "test_3_health": False,
    "test_4_home": False,
    "test_5_announcements": False,
    "test_6_events": False,
    "test_7_quizzes": False,
    "test_8_invalid_login": False,
}

admin_token = None

print("=" * 80)
print("TEST 2: ADMIN SEEDER & LOGIN TEST")
print("=" * 80)

try:
    login_data = {
        "email": "admin@aelcmachavaram.org",
        "password": "StrongPassword123"
    }
    response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
    print(f"✅ Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    
    if response.status_code == 200 and "token" in data:
        admin_token = data.get("token")
        print(f"✅ Token received: {admin_token[:50]}...")
        results["test_2_admin_login"] = True
    else:
        print("❌ Admin login failed")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("TEST 14.1: API HEALTH ENDPOINT")
print("=" * 80)

try:
    response = requests.get(f"{BASE_URL}/health")
    print(f"✅ Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    if response.status_code == 200 and data.get("status") == "ok":
        results["test_3_health"] = True
        print("✅ Health check passed")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("TEST 14.2: GET HOME CONTENT")
print("=" * 80)

try:
    response = requests.get(f"{BASE_URL}/home")
    print(f"✅ Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"Response keys: {list(data.keys())}")
        results["test_4_home"] = True
        print("✅ Home content retrieved")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("TEST 14.3: GET ANNOUNCEMENTS")
print("=" * 80)

try:
    response = requests.get(f"{BASE_URL}/announcements")
    print(f"✅ Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"Announcements count: {len(data)}")
        results["test_5_announcements"] = True
        print("✅ Announcements retrieved")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("TEST 14.4: GET EVENTS")
print("=" * 80)

try:
    response = requests.get(f"{BASE_URL}/events")
    print(f"✅ Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"Events count: {len(data)}")
        results["test_6_events"] = True
        print("✅ Events retrieved")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("TEST 14.5: GET QUIZZES")
print("=" * 80)

try:
    response = requests.get(f"{BASE_URL}/quizzes")
    print(f"✅ Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"Quizzes count: {len(data)}")
        results["test_7_quizzes"] = True
        print("✅ Quizzes retrieved")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("TEST 15.1: INVALID LOGIN TEST")
print("=" * 80)

try:
    login_data = {
        "email": "admin@aelcmachavaram.org",
        "password": "WrongPassword123"
    }
    response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
    print(f"Status: {response.status_code}")
    if response.status_code != 200:
        print(f"✅ Invalid login correctly rejected: {response.status_code}")
        results["test_8_invalid_login"] = True
    else:
        print("❌ Invalid login was accepted (should have failed)")
except Exception as e:
    print(f"❌ Error: {str(e)}")

print("\n" + "=" * 80)
print("SUMMARY")
print("=" * 80)
for test, passed in results.items():
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"{test}: {status}")

passed_count = sum(1 for v in results.values() if v)
print(f"\nTotal: {passed_count}/{len(results)} tests passed")
