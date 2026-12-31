# 12-22: web copies of real Guest Insiders and client pieces for the service slideshows.
# Usage: python -I _tools/work-images.py   (reads from Desktop\GI, writes assets/work)
import os
from PIL import Image
GI = 'C:/Users/Admin/Desktop/GI/'
P = GI + 'promo resources/GI images/'
pieces = {   # posters and print: kept whole (shown with object-fit: contain)
  'gi-postcard-front': P + '1 guest_insiders_guide_6x4 (5.75 x 4.75 in) (8.5 x 5.5 in).png',
  'gi-postcard-back': P + '2 guest_insiders_guide_6x4 (5.75 x 4.75 in) (8.5 x 5.5 in).png',
  'gi-hotel-guide': P + '6 HOTEL GUIDE.png',
  'gi-gm-letter': P + '7 GENERAL MANAGER LETTER.png',
  'gi-gsm-letter': P + '9 Guest Services Manager Program Intro letter.png',
  'emeralds-gift': P + 'Emeralds International Holiday Gift Certificate.png',
  'emeralds-brochure': P + 'Emeralds International Key West Brochure.png',
  'emeralds-cleaning': P + 'Holiday Emerald Jewelry Cleaning Ad.png',
  'gi-keywest-card': P + 'Key West Locals\u2019 Guide QR Card.png',
  'gi-placed-card': P + '{2F0D4246-CDE8-4854-9A0E-CCF932C70CC7}.png',
  'gi-find-you-card': P + '{A2C7FE68-02F4-4383-8FCD-9CA7E0FEE06A}.png',
  'gi-sta-street': GI + 'promo resources/St. Augustine Street Adventure (1).png',
  'gi-moves-guests': GI + 'promo resources/St. Augustine Marketing That Moves Guests (1).png',
  'gi-coastal-brochure': GI + 'Florida Coastal Advertising Brochure.png',
  'hdg-cover': 'assets/hdg/brochure-cover.webp',
  'hdg-inside': 'assets/hdg/brochure-inside.webp',
}
photos = {   # photos: cropped to 16:10
  'stp-pier': GI + 'STP web/images/st-pete-pier-head.jpg',
}
os.makedirs('assets/work', exist_ok=True)
for name, src in pieces.items():
    im = Image.open(src).convert('RGB'); im.thumbnail((1200, 1200), Image.LANCZOS)
    im.save(f'assets/work/{name}.jpg', quality=84, optimize=True, progressive=True); print(name, im.size)
for name, src in photos.items():
    im = Image.open(src).convert('RGB'); w, h = im.size; th = round(w * 10 / 16)
    if th <= h: im = im.crop((0, (h - th) // 2, w, (h - th) // 2 + th))
    else: tw = round(h * 16 / 10); im = im.crop(((w - tw) // 2, 0, (w - tw) // 2 + tw, h))
    im.resize((960, 600), Image.LANCZOS).save(f'assets/work/{name}.jpg', quality=82, optimize=True, progressive=True); print(name)
