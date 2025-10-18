import csv
from collections import Counter

# Read absent names
absent_names = []
with open('backend/data/absent_names.csv', 'r', encoding='utf-8') as f:
    reader = csv.reader(f)
    next(reader)  # Skip header
    for row in reader:
        if row:
            absent_names.append(row[0])

# Analyze patterns
print(f"Total absent names: {len(absent_names)}")
print("\nSample of absent names:")
for name in absent_names[:30]:
    print(f"  {name}")

# Check for common patterns
patterns = {
    'Counties': [name for name in absent_names if 'county' in name.lower()],
    'Districts': [name for name in absent_names if 'district' in name.lower()],
    'Municipalities': [name for name in absent_names if 'municipality' in name.lower()],
    'Provinces': [name for name in absent_names if 'province' in name.lower()],
    'Regions': [name for name in absent_names if 'region' in name.lower()],
    'Small_towns': [name for name in absent_names if len(name) < 15 and not any(word in name.lower() for word in ['county', 'district', 'municipality', 'province', 'region'])],
    'Long_names': [name for name in absent_names if len(name) > 25]
}

print(f"\nBreakdown by type:")
for pattern, names in patterns.items():
    print(f"{pattern}: {len(names)}")
    if names:
        print(f"  Examples: {', '.join(names[:5])}")

# Check starting letters
first_letters = Counter(name[0].upper() for name in absent_names if name)
print(f"\nMost common starting letters:")
for letter, count in first_letters.most_common(10):
    print(f"  {letter}: {count}")

# Check for special characters
special_chars = [name for name in absent_names if not name.replace(' ', '').replace('-', '').replace("'", '').isalpha()]
print(f"\nNames with special characters: {len(special_chars)}")
if special_chars:
    print(f"  Examples: {', '.join(special_chars[:10])}")