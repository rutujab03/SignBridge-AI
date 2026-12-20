import os

# Create SVG content for a given letter/number
def create_svg(content, filename):
    svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="#f0f9ff"/>
  <text x="100" y="100" font-size="80" text-anchor="middle" dominant-baseline="middle" fill="#2563eb" font-weight="bold">{content}</text>
  <text x="100" y="140" font-size="14" text-anchor="middle" fill="#64748b">ISL Sign</text>
</svg>'''
    
    with open(filename, 'w') as f:
        f.write(svg_content)

# Directory path
dir_path = os.path.dirname(os.path.abspath(__file__))

# Create alphabet SVGs
alphabet = list("CDEFGHIJKLMNOPQRSTUVWXYZ")
for letter in alphabet:
    create_svg(letter, os.path.join(dir_path, f"{letter}.svg"))

# Create number SVGs
numbers = list("0123456789")
for num in numbers:
    create_svg(num, os.path.join(dir_path, f"{num}.svg"))

# Create 10.svg
create_svg("10", os.path.join(dir_path, "10.svg"))

print("All SVG files created successfully!")
