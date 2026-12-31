from PIL import Image
T='C:/Users/Admin/.claude/projects/C--Users-Admin-Desktop-xenia-holdings/e0730509-48c6-44ea-8b6f-398f54da2c03/tool-results/mcp-Claude_Browser-blob-'
for src,out in (('1798047398470-di7u68','carpentry-3'),('1798047448039-6wvyvv','hdg-1')):
    im=Image.open(T+src+'.jpg').convert('RGB'); print(out,im.size); assert im.size==(1280,800)
    im.save(f'assets/portfolio/{out}.jpg',quality=88); im.resize((720,450),Image.LANCZOS).save(f'assets/portfolio/{out}-720.jpg',quality=86)
