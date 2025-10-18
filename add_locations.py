import json
import requests
import time

# Names to add
names_to_add = [
    "'Adan", "'Ali Sabieh", "'Amran", "'Aqqaba", "'Asir",
    "'s Gravenmoer", "'s-Graveland", "'s-Gravenland", "'s-Gravenzande",
    "'s-Heerenberg", "'s-Hertogenbosch", "'t Hofke", "'t Horntje",
    "'t Kabel", "'t Nopeind", "'t Veld", "'t Zand"
]

def geocode_name(name):
    # Clean name for API
    clean_name = name.replace("'", "").strip()
    url = f"https://nominatim.openstreetmap.org/search?q={clean_name}&format=json&limit=1"
    
    try:
        response = requests.get(url, headers={'User-Agent': 'LocationFinder/1.0'})
        data = response.json()
        if data:
            return float(data[0]['lat']), float(data[0]['lon'])
    except:
        pass
    return None, None

# Load existing location.json
with open('frontend/public/location.json', 'r', encoding='utf-8') as f:
    locations = json.load(f)

# Add new locations
new_locations = []
for name in names_to_add:
    print(f"Geocoding: {name}")
    lat, lng = geocode_name(name)
    
    if lat and lng:
        new_location = {
            "name": name,
            "latitude": lat,
            "longitude": lng
        }
        new_locations.append(new_location)
        print(f"  Found: {lat}, {lng}")
    else:
        print(f"  Not found")
    
    time.sleep(1)  # Rate limiting

# Add to existing locations
locations.extend(new_locations)

# Save updated file
with open('frontend/public/location.json', 'w', encoding='utf-8') as f:
    json.dump(locations, f, indent=2, ensure_ascii=False)

print(f"\nAdded {len(new_locations)} new locations to location.json")