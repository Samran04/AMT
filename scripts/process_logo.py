import base64
from PIL import Image
import io
import os
import sys

# Increase recursion limit
sys.setrecursionlimit(50000)

def is_white(pixel):
    # High threshold for "pure" white to distinguish from gray-scale edges
    return pixel[0] > 230 and pixel[1] > 230 and pixel[2] > 230

def is_red(pixel):
    # Detect red-ish pixels
    # R is dominant, G and B are lower
    return pixel[0] > 130 and pixel[1] < 120 and pixel[2] < 120

def get_neighbors(x, y, width, height):
    dummy = []
    if x > 0: dummy.append((x - 1, y))
    if x < width - 1: dummy.append((x + 1, y))
    if y > 0: dummy.append((x, y - 1))
    if y < height - 1: dummy.append((x, y + 1))
    return dummy

def process_logos(input_path, output_dir):
    print(f"Processing {input_path}...")
    
    try:
        img = Image.open(input_path).convert("RGBA")
        width, height = img.size
        print(f"Image Size: {width}x{height}")
        
        pixels = img.load()
        
        # Matrix to track visited *white* pixels
        visited = [[False for _ in range(height)] for _ in range(width)]
        
        # Classification for each pixel: 'keep' or 'transparent'
        action_map = [[None for _ in range(height)] for _ in range(width)]
        
        # Iterate over all pixels to find white components
        for x in range(width):
            for y in range(height):
                current_pixel = pixels[x, y]
                
                # We only perform Component Analysis on visually WHITE pixels
                if not is_white(current_pixel):
                    continue
                    
                if not visited[x][y]:
                     # BFS to find component
                    queue = [(x, y)]
                    visited[x][y] = True
                    component_pixels = [(x, y)]
                    
                    has_red_neighbor = False
                    
                    idx = 0
                    while idx < len(queue):
                        cx, cy = queue[idx]
                        idx += 1
                        
                        neighbors = get_neighbors(cx, cy, width, height)
                        for nx, ny in neighbors:
                            neighbor_pixel = pixels[nx, ny]
                            
                            # Check neighbors
                            if is_red(neighbor_pixel):
                                has_red_neighbor = True
                                
                            # Continue BFS
                            if is_white(neighbor_pixel) and not visited[nx][ny]:
                                visited[nx][ny] = True
                                queue.append((nx, ny))
                                component_pixels.append((nx, ny))
                    
                    # Decide fate of component
                    # Rule: Only keep white if it is "protected" by Red neighbors (Text in Badge)
                    # All other white (Background, Holes in black text) -> Transparent
                    
                    fate = 'transparent'
                    if has_red_neighbor:
                        fate = 'keep_white'
                    
                    for px, py in component_pixels:
                        action_map[px][py] = fate

        # Construct new images
        # Strategy: Anti-aliased Black->White conversion
        
        swapped_img = Image.new("RGBA", (width, height))
        swapped_pixels = swapped_img.load()
        
        for x in range(width):
            for y in range(height):
                pixel = pixels[x, y]
                
                # Check 1: RED
                if is_red(pixel):
                    # Keep Red
                    swapped_pixels[x, y] = pixel
                    continue

                # Check 2: WHITE (Pure White)
                if is_white(pixel):
                    fate = action_map[x][y]
                    if fate == 'keep_white':
                        # Valid White Text in Badge -> Convert to BLACK
                        swapped_pixels[x, y] = (0, 0, 0, 255)
                    else:
                        # Background/Hole -> Transparent
                        swapped_pixels[x, y] = (0, 0, 0, 0)
                    continue

                # Check 3: DARK/GRAY (Black Text / Anti-aliasing)
                # Convert to White with Alpha
                # Calculate brightness
                brightness = (pixel[0] + pixel[1] + pixel[2]) / 3.0
                
                # Alpha is high when brightness is low (Black -> Opaqye)
                # Alpha is low when brightness is high (Light Gray -> Transparent)
                
                # Enhance curve: (255 - brightness)
                alpha = 255 - brightness
                
                # Clamp alpha
                alpha = max(0, min(255, alpha))
                
                # boost alpha to make text clearer?
                # alpha = alpha * 1.5
                alpha = min(255, alpha * 1.5)
                
                swapped_pixels[x, y] = (255, 255, 255, int(alpha))
        
        # Crop to content bounding box
        bbox = swapped_img.getbbox()
        if bbox:
            print(f"Cropping from {width}x{height} to {bbox}")
            swapped_img = swapped_img.crop(bbox)
        else:
            print("Warning: Image is completely transparent!")

        # Save results
        save_svg(swapped_img, os.path.join(output_dir, "logo.svg"))
        save_svg(swapped_img, os.path.join(output_dir, "logo-1.svg"))
        
        print("Successfully processed logos with Enhanced Anti-Aliasing.")

    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Error: {e}")

def save_svg(img, output_path):
    buffered = io.BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()
    
    width, height = img.size
    
    svg_content = f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <image width="{width}" height="{height}" xlink:href="data:image/png;base64,{img_str}"/>
</svg>'''
    
    with open(output_path, "w") as f:
        f.write(svg_content)
    print(f"Saved {output_path}")

if __name__ == "__main__":
    base_dir = r"C:\Users\LENOVO\Documents\AMT\AMT\public"
    input_file = os.path.join(base_dir, "logo.png")
    process_logos(input_file, base_dir)
