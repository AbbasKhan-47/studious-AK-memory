#!/bin/bash

# Test script for AI Video Dubbing API

API_URL="http://localhost:8000"

echo "🧪 Testing AI Video Dubbing API"
echo "================================"
echo ""

# Test 1: Check if API is running
echo "1️⃣  Testing API health..."
response=$(curl -s -o /dev/null -w "%{http_code}" $API_URL/)
if [ $response -eq 200 ]; then
    echo "✅ API is running"
    curl -s $API_URL/ | python3 -m json.tool
else
    echo "❌ API is not responding (HTTP $response)"
    exit 1
fi

echo ""
echo "================================"
echo ""

# Test 2: Check API documentation
echo "2️⃣  API Documentation available at:"
echo "   📚 Swagger UI: $API_URL/docs"
echo "   📚 ReDoc: $API_URL/redoc"

echo ""
echo "================================"
echo ""

# Test 3: Show available endpoints
echo "3️⃣  Available Endpoints:"
echo "   POST   $API_URL/upload       - Upload video file"
echo "   POST   $API_URL/process      - Start dubbing process"
echo "   GET    $API_URL/status/{id}  - Check processing status"
echo "   GET    $API_URL/download/{id} - Download dubbed video"

echo ""
echo "================================"
echo ""

echo "✅ API tests completed!"
echo ""
echo "To test with a video file:"
echo "  curl -X POST -F 'file=@your_video.mp4' $API_URL/upload"
echo ""
