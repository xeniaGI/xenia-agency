# 12-22: high-resolution copies for the hover slideshows, kept at each photo's natural shape (no pre-crop),
# so the card can fit them with object-fit: cover at any size. Writes assets/hov/<name>.jpg (longest side up to 1800px).
# Usage: python -I _tools/hov-hires.py
import os, re
from PIL import Image, ImageOps
G = 'C:/Users/Admin/Desktop/GI/'
A = G + 'GI global/sta/images/'; P = G + 'STP web/images/'; L = P + 'listings/'
src = {
  'drone-clearwater': G + 'GI global/_source/images/cities/clearwater-aerial.jpg', 'drone-bayfront': A + 'casa-reina.jpg',
  'photo-harrys': A + 'harry-s-restuarant-saint-augustine-dinin-gre3.jpg', 'photo-parkshore': L + 'parkshore-grill.jpg',
  'motion-pour': L + 'intermezzo.jpg', 'gi-moves-guests': G + 'promo resources/St. Augustine Marketing That Moves Guests (1).png',
  'mural-bandit': L + 'bandit-coffee.jpg', 'mural-brewing': L + 'st-pete-brewing.jpg',
  'menu-kingfish-sushi': A + 'sushi-in-a-circle-kingfish.jpg', 'menu-birch-vine': L + 'birch-and-vine.jpg',
  'print-hdg-back': A + 'historic-dining-guide-back.jpg', 'print-concierge-card': A + 'concierge-qr-card-back-refined.jpg',
  'tv-sunset-tour': A + 'floridawatertours-sunsettour-2000x1200-web.jpg', 'tv-bay-night': A + 'matanzas-bay-night.jpg',
  'gi-coastal-brochure': G + 'Florida Coastal Advertising Brochure.png',
  'emeralds-brochure': G + 'promo resources/GI images/Emeralds International Key West Brochure.png',
  'web-gi-global': 'assets/portfolio/gi-global-1.jpg', 'web-gig': 'assets/portfolio/gig-1.jpg',
  'hdg-cover': 'assets/hdg/brochure-cover.webp', 'hdg-inside': 'assets/hdg/brochure-inside.webp',
  'gi-postcard-front': G + 'promo resources/GI images/1 guest_insiders_guide_6x4 (5.75 x 4.75 in) (8.5 x 5.5 in).png',
  'gi-sta-street': G + 'promo resources/St. Augustine Street Adventure (1).png',
}
os.makedirs('assets/hov', exist_ok=True)
for k, f in src.items():
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    im.thumbnail((1800, 1800), Image.LANCZOS)
    im.save(f'assets/hov/{k}.jpg', 'JPEG', quality=85, optimize=True, progressive=True)
    print(k, im.size)
