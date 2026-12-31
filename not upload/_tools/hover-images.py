# 12-22: web copies for the hover slideshows (branding: multimedia + materials) and the social media Facebook ad.
# Real photos from the Guest Insiders St. Augustine, St. Pete and Clearwater sites. Usage: python -I _tools/hover-images.py
from PIL import Image, ImageOps
G = 'C:/Users/Admin/Desktop/GI/'
A = G + 'GI global/sta/images/'; P = G + 'STP web/images/'; L = P + 'listings/'
src = {
  'drone-clearwater': G + 'GI global/images/cities/clearwater-aerial.jpg',
  'drone-fort': A + 'river-and-fort.jpg',
  'photo-aviles-fish': A + 'aviles-whole-fish.jpg',
  'photo-parkshore': L + 'parkshore-grill.jpg',
  'motion-pour': L + 'intermezzo.jpg',
  'mural-bandit': L + 'bandit-coffee.jpg',
  'mural-brewing': L + 'st-pete-brewing.jpg',
  'menu-casa-reina': A + 'casa-reina-1.jpg',
  'menu-birch-vine': L + 'birch-and-vine.jpg',
  'print-hdg-back': A + 'historic-dining-guide-back.jpg',
  'print-concierge-card': A + 'concierge-qr-card-back-refined.jpg',
  'fb-latte': L + 'black-crow.jpg',
  'fb-cups': P + 'cat-coffee.jpg',
  'fb-shop': A + 'coffee-shop.jpg',
  'fb-cafe-front': A + 'cityperks-exterior-adj-web-0.jpg',
  'tv-sunset-tour': A + 'floridawatertours-sunsettour-2000x1200-web.jpg',
  'tv-bay-night': A + 'matanzas-bay-night.jpg',
  'web-gi-global': 'assets/portfolio/gi-global-1.jpg',
  'web-gig': 'assets/portfolio/gig-1.jpg',
  'more-trolley': A + 'trolley.jpg',
  'fb-affogato': A + 'beautifully-served-coffee-with-ice-cream-dehx.jpg',
}
W, H = 960, 600
for k, f in src.items():
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    im = ImageOps.fit(im, (W, H), Image.LANCZOS, centering=(0.5, 0.45))
    im.save(f'assets/work/{k}.jpg', 'JPEG', quality=80, optimize=True, progressive=True)
    print(k, im.size)
