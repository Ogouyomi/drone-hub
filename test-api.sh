#!/bin/bash

echo "🧪 Test de l'API Backend Drone Hub"
echo "=================================="
echo ""

API_KEY="pk_4260e2da267a7f5269f10cc0f733005fe5c54d9cc8fc7f05ac9cb89e06efb9bc"

echo "📡 Test 1: API Health Check"
response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:9000/health)
if [ "$response" = "200" ]; then
    echo "✅ Backend Medusa: ONLINE (HTTP $response)"
else
    echo "❌ Backend Medusa: OFFLINE (HTTP $response)"
fi
echo ""

echo "📡 Test 2: Products API (Locale FR)"
response=$(curl -s -w "\n%{http_code}" \
    -H "x-publishable-api-key: $API_KEY" \
    "http://localhost:9000/store/products-enhanced?locale=fr")

http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | sed '$d')

if [ "$http_code" = "200" ]; then
    echo "✅ API Products FR: OK (HTTP $http_code)"
    count=$(echo "$body" | grep -o '"count":[0-9]*' | grep -o '[0-9]*')
    echo "   Nombre de produits: $count"
    
    echo "$body" | grep -o '"title":"[^"]*"' | head -4 | while read -r line; do
        title=$(echo "$line" | sed 's/"title":"\(.*\)"/\1/')
        echo "   - $title"
    done
else
    echo "❌ API Products FR: ERREUR (HTTP $http_code)"
fi
echo ""

echo "📡 Test 3: Products API (Locale EN)"
response=$(curl -s -w "\n%{http_code}" \
    -H "x-publishable-api-key: $API_KEY" \
    "http://localhost:9000/store/products-enhanced?locale=en")

http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | sed '$d')

if [ "$http_code" = "200" ]; then
    echo "✅ API Products EN: OK (HTTP $http_code)"
    count=$(echo "$body" | grep -o '"count":[0-9]*' | grep -o '[0-9]*')
    echo "   Nombre de produits: $count"
else
    echo "❌ API Products EN: ERREUR (HTTP $http_code)"
fi
echo ""

echo "📡 Test 4: Regions API"
response=$(curl -s -o /dev/null -w "%{http_code}" \
    -H "x-publishable-api-key: $API_KEY" \
    http://localhost:9000/store/regions)

if [ "$response" = "200" ]; then
    echo "✅ API Regions: OK (HTTP $response)"
else
    echo "❌ API Regions: ERREUR (HTTP $response)"
fi
echo ""

echo "=================================="
echo "✅ Tests terminés !"
