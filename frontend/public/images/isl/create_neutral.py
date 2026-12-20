import os

# Create neutral placeholder SVG
def create_neutral_svg(content, filename):
    svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="#f8fafc" rx="10" stroke="#e2e8f0" stroke-width="2"/>
  <text x="100" y="80" font-size="48" text-anchor="middle" dominant-baseline="middle" fill="#64748b" font-weight="bold">{content}</text>
  <text x="100" y="110" font-size="11" text-anchor="middle" fill="#94a3b8">Add ISL hand sign image</text>
  <text x="100" y="125" font-size="10" text-anchor="middle" fill="#cbd5e1">showing correct posture</text>
  <line x1="50" y1="140" x2="150" y2="140" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5,5"/>
  <text x="100" y="160" font-size="9" text-anchor="middle" fill="#94a3b8">Replace this file with:</text>
  <text x="100" y="175" font-size="9" text-anchor="middle" fill="#64748b">{content}.jpg or {content}.png</text>
</svg>'''
    
    with open(filename, 'w') as f:
        f.write(svg_content)

# Directory path
dir_path = os.path.dirname(os.path.abspath(__file__))

# Create alphabet SVGs
alphabet = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
for letter in alphabet:
    create_neutral_svg(letter, os.path.join(dir_path, f"{letter}.svg"))

# Create number SVGs
numbers = list("0123456789")
for num in numbers:
    create_neutral_svg(num, os.path.join(dir_path, f"{num}.svg"))

# Create 10.svg
create_neutral_svg("10", os.path.join(dir_path, "10.svg"))

print("Neutral placeholder SVGs created successfully!")
