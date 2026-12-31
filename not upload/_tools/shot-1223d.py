from PIL import Image
src='C:/Users/Admin/.claude/projects/C--Users-Admin-Desktop-xenia-holdings/e0730509-48c6-44ea-8b6f-398f54da2c03/tool-results/mcp-Claude_Browser-blob-1798064457935-0v1s2k.jpg'
im=Image.open(src).convert('RGB').crop((0,0,1280,800)); assert im.size==(1280,800)
im.save('assets/portfolio/hdg-1.jpg',quality=88); im.resize((720,450),Image.LANCZOS).save('assets/portfolio/hdg-1-720.jpg',quality=86); print('saved')
