#!/usr/bin/env python3
"""
Simple icon generator for the Gmail Response Assistant extension.
Creates basic placeholder icons using PIL/Pillow.

Install Pillow: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Error: Pillow is not installed.")
    print("Install it with: pip install Pillow")
    exit(1)

import os

def generate_icon(size):
    """Generate a simple icon with gradient background and envelope symbol."""
    # Create image with gradient background
    img = Image.new('RGBA', (size, size), (26, 115, 232, 255))

    # Create a simple gradient effect
    draw = ImageDraw.Draw(img)

    # Draw gradient from blue to green
    for y in range(size):
        ratio = y / size
        r = int(26 + (52 - 26) * ratio)
        g = int(115 + (168 - 115) * ratio)
        b = int(232 + (83 - 232) * ratio)
        draw.line([(0, y), (size, y)], fill=(r, g, b, 255))

    # Add rounded corners
    mask = Image.new('L', (size, size), 0)
    mask_draw = ImageDraw.Draw(mask)
    radius = int(size * 0.15)
    mask_draw.rounded_rectangle([(0, 0), (size, size)], radius=radius, fill=255)
    img.putalpha(mask)

    # Draw envelope
    margin = int(size * 0.2)
    env_width = size - (margin * 2)
    env_height = int(env_width * 0.7)
    env_x = margin
    env_y = (size - env_height) // 2

    line_width = max(1, int(size * 0.08))

    # Envelope body
    draw.rectangle(
        [(env_x, env_y), (env_x + env_width, env_y + env_height)],
        outline=(255, 255, 255, 255),
        width=line_width
    )

    # Envelope flap
    draw.line(
        [(env_x, env_y), (env_x + env_width // 2, env_y + env_height // 2)],
        fill=(255, 255, 255, 255),
        width=line_width
    )
    draw.line(
        [(env_x + env_width // 2, env_y + env_height // 2), (env_x + env_width, env_y)],
        fill=(255, 255, 255, 255),
        width=line_width
    )

    # Add sparkle (yellow circle)
    sparkle_x = int(env_x + env_width * 0.8)
    sparkle_y = int(env_y - size * 0.05)
    sparkle_size = int(size * 0.12)

    draw.ellipse(
        [(sparkle_x - sparkle_size, sparkle_y - sparkle_size),
         (sparkle_x + sparkle_size, sparkle_y + sparkle_size)],
        fill=(251, 188, 4, 255)
    )

    # Sparkle highlight
    highlight_size = int(sparkle_size * 0.4)
    highlight_x = int(sparkle_x - sparkle_size * 0.3)
    highlight_y = int(sparkle_y - sparkle_size * 0.3)
    draw.ellipse(
        [(highlight_x - highlight_size, highlight_y - highlight_size),
         (highlight_x + highlight_size, highlight_y + highlight_size)],
        fill=(255, 255, 255, 255)
    )

    return img

def main():
    """Generate all required icon sizes."""
    # Create icons directory if it doesn't exist
    icons_dir = 'icons'
    os.makedirs(icons_dir, exist_ok=True)

    sizes = [16, 48, 128]

    for size in sizes:
        img = generate_icon(size)
        filename = f'{icons_dir}/icon{size}.png'
        img.save(filename, 'PNG')
        print(f'Generated {filename}')

    print('All icons generated successfully!')

if __name__ == '__main__':
    main()
