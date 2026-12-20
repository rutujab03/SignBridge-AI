import os

# Create hand silhouette SVG with letter overlay
def create_hand_svg(content, filename):
    svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="#f0f9ff" rx="10"/>
  <!-- Hand silhouette background -->
  <g transform="translate(100, 90)" opacity="0.2">
    <path d="M-25 -40 C-35 -40 -40 -30 -40 -20 L-40 10 C-40 20 -35 30 -25 30 L-15 30 L-15 50 C-15 60 -10 70 0 70 C10 70 15 60 15 50 L15 30 L25 30 C35 30 40 20 40 10 L40 -20 C40 -30 35 -40 25 -40 Z" fill="#2563eb"/>
  </g>
  <!-- Letter/Number -->
  <text x="100" y="110" font-size="60" text-anchor="middle" dominant-baseline="middle" fill="#2563eb" font-weight="bold">{content}</text>
  <!-- Label -->
  <text x="100" y="150" font-size="12" text-anchor="middle" fill="#64748b">ISL Hand Sign</text>
  <text x="100" y="170" font-size="10" text-anchor="middle" fill="#94a3b8">Replace with actual image</text>
</svg>'''
    
    with open(filename, 'w') as f:
        f.write(svg_content)

# Directory path
dir_path = os.path.dirname(os.path.abspath(__file__))

# Create alphabet SVGs with hand silhouette
alphabet = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
for letter in alphabet:
    create_hand_svg(letter, os.path.join(dir_path, f"{letter}.svg"))

# Create number SVGs with hand silhouette
numbers = list("0123456789")
for num in numbers:
    create_hand_svg(num, os.path.join(dir_path, f"{num}.svg"))

# Create 10.svg
create_hand_svg("10", os.path.join(dir_path, "10.svg"))

print("All SVG files with hand silhouette created successfully!")
