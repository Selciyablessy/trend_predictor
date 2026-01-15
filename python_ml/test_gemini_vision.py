from google import genai
import base64

# Initialize client (API key should already be set in environment)
client = genai.Client()

# Load image (PNG, JPG, JPEG all supported)
image_path = "test.png"   # change to your image file

with open(image_path, "rb") as f:
    image_bytes = f.read()

image_base64 = base64.b64encode(image_bytes).decode("utf-8")

# Send to Gemini Vision
response = client.models.generate_content(
    model="gemini-2.5-flash-image",
    contents=[
        {
            "role": "user",
            "parts": [
                {"text": "Describe this image in one short paragraph."},
                {
                    "inline_data": {
                        "mime_type": "image/png",   # 👈 works for PNG
                        "data": image_base64
                    }
                }
            ]
        }
    ]
)

print(response.text)
