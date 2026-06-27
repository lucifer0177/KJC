import re

with open('src/lib/newArrivalsData.ts', 'r') as f:
    data = f.read()

# Replace single image arrays with double image arrays
data = re.sub(
    r'images: \["(https://images\.unsplash\.com/photo-[^"]+)"\]',
    r'images: ["\1", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]',
    data
)

with open('src/lib/newArrivalsData.ts', 'w') as f:
    f.write(data)

print('Updated all products with secondary images!')
