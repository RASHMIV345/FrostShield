import sys

sys.path.insert(
    0,
    "backend/functions/analyze"
)

from app import validate_message

# Test 1: Valid message
event = {
    "body": '{"message": "Christmas gift offer!"}'
}

assert validate_message(event) == "Christmas gift offer!"

# Test 2: Empty message
try:
    validate_message({
        "body": '{"message": ""}'
    })
    raise AssertionError("Empty message was accepted")
except ValueError:
    pass

# Test 3: Missing message
try:
    validate_message({
        "body": '{}'
    })
    raise AssertionError("Missing message was accepted")
except ValueError:
    pass

print("All input validation tests passed!")