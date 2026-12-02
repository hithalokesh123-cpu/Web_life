import os
import requests
from dotenv import load_dotenv

load_dotenv(override=True)

key = os.getenv("GEMINI_API_KEY", "").strip()

url = "https://generativelanguage.googleapis.com/v1beta/models"

response = requests.get(
    url,
    headers={"x-goog-api-key": key}
)

print("Status code:", response.status_code)
print("Response:", response.text[:1000])