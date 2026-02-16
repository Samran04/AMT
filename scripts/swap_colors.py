import os

file_path = r"c:\Users\LENOVO\Documents\AMT\AMT\public\logo-1.svg"

try:
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Verify colors exist
    has_black = "#000000" in content
    has_white = "#ffffff" in content
    
    print(f"Contains #000000: {has_black}")
    print(f"Contains #ffffff: {has_white}")

    if not has_black and not has_white:
        print("No target colors found to swap.")
        exit(0)

    # Swap #000000 and #ffffff using a placeholder
    placeholder = "___TEMP_BLACK___"
    new_content = content.replace("#000000", placeholder)
    new_content = new_content.replace("#ffffff", "#000000")
    new_content = new_content.replace(placeholder, "#ffffff")

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("Colors swapped successfully.")

except Exception as e:
    print(f"Error: {e}")
