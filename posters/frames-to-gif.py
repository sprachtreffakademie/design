"""Assemble transparent PNG frames into a looping GIF with exact per-frame timing.
Usage: python3 frames-to-gif.py <frames_dir> <out.gif> <fps>"""
import sys, glob
from PIL import Image
d, out, fps = sys.argv[1], sys.argv[2], int(sys.argv[3])
frames = []
for f in sorted(glob.glob(d + '/f*.png')):
    im = Image.open(f).convert('RGBA')
    alpha = im.getchannel('A').point(lambda a: 255 if a >= 128 else 0)
    p = im.convert('RGB').quantize(colors=255, method=Image.Quantize.MEDIANCUT)
    p.paste(255, mask=alpha.point(lambda a: 255 - a))   # index 255 = transparent
    frames.append(p)
ms = round(1000 / fps)
frames[0].save(out, save_all=True, append_images=frames[1:], duration=ms, loop=0,
               transparency=255, disposal=2, optimize=False)
print('frames', len(frames), 'total s', len(frames) * ms / 1000)
