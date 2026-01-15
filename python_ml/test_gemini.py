import os
from google import genai

# Create client using your API key
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

# Test text generation
response = client.models.generate_content(
    model="gemini-1.5-flash",
    contents="Say hello in one short sentence."
)

print(response.text)
