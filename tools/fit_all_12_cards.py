# -*- coding: utf-8 -*-
import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

CARD_SPECS = [
    {
        'id': 'p01_timeless',
        'title': ['Experience', '& Roles'],
        'sub': '5 INTERNSHIPS · SOC TRIAGE',
        'btn': 'EXPLORE',
        'text_bbox': (75, 45, 175, 205),
        'angle': 14.2,
        'pos': (45, 78),
        'title_size': 20,
        'sub_size': 7.0,
        'line_spacing': 23,
        'mode': 'rotate'
    },
    {
        'id': 'p02_game',
        'title': ['CTF &', 'Competitions'],
        'sub': 'IIT MADRAS 1ST · HACKATHONS',
        'btn': 'EXPLORE',
        'text_bbox': (60, 30, 185, 205),
        'angle': 12.0,
        'pos': (38, 70),
        'title_size': 20,
        'sub_size': 7.0,
        'line_spacing': 23,
        'mode': 'rotate'
    },
    {
        'id': 'p03_build',
        'title': ['Featured', 'Projects'],
        'sub': 'AUTONOMOUS DEFENSE · AI SYSTEMS',
        'btn': 'EXPLORE',
        'text_bbox': (85, 45, 230, 235),
        'angle': 0.0,
        'pos': (50, 86),
        'title_size': 24,
        'sub_size': 7.5,
        'line_spacing': 28,
        'mode': 'curve'
    },
    {
        'id': 'p04_driven',
        'title': ['Blue Team', 'Systems'],
        'sub': 'ARCHITECTURE · SOC PIPELINE',
        'btn': 'EXPLORE',
        'text_bbox': (100, 65, 245, 255),
        'angle': -13.2,
        'pos': (72, 114),
        'title_size': 22,
        'sub_size': 7.5,
        'line_spacing': 26,
        'mode': 'rotate'
    },
    {
        'id': 'p05_ideas',
        'title': ['Interactive', 'Demos'],
        'sub': 'LIVE SECURITY TOOLS',
        'btn': 'EXPLORE',
        'text_bbox': (45, 20, 145, 125),
        'angle': -2.5,
        'pos': (22, 50),
        'title_size': 16,
        'sub_size': 6.0,
        'line_spacing': 19,
        'mode': 'rotate'
    },
    {
        'id': 'p06_sound',
        'title': ['Custom', 'Tooling'],
        'sub': 'SUBNET SCANNERS · CLI',
        'btn': 'EXPLORE',
        'text_bbox': (45, 12, 145, 105),
        'angle': -1.5,
        'pos': (15, 50),
        'title_size': 15,
        'sub_size': 5.5,
        'line_spacing': 18,
        'mode': 'rotate'
    },
    {
        'id': 'p07_food',
        'title': ['Origin', '& Bio'],
        'sub': 'DSU TRICHY · VISION',
        'btn': 'EXPLORE',
        'text_bbox': (45, 20, 145, 120),
        'angle': 1.0,
        'pos': (24, 50),
        'title_size': 16,
        'sub_size': 6.0,
        'line_spacing': 19,
        'mode': 'rotate'
    },
    {
        'id': 'p08_travel',
        'title': ['Research &', 'Security'],
        'sub': 'IJNRD IF 8.76 PAPER',
        'btn': 'EXPLORE',
        'text_bbox': (45, 15, 145, 115),
        'angle': 2.5,
        'pos': (18, 50),
        'title_size': 15,
        'sub_size': 5.5,
        'line_spacing': 18,
        'mode': 'rotate'
    },
    {
        'id': 'p09_space',
        'title': ['Credentials', '& Certs'],
        'sub': 'ISO 27001 LA · CLLMSE',
        'btn': 'EXPLORE',
        'text_bbox': (45, 15, 145, 125),
        'angle': 3.5,
        'pos': (18, 50),
        'title_size': 15,
        'sub_size': 5.5,
        'line_spacing': 18,
        'mode': 'rotate'
    },
    {
        'id': 'p10_play',
        'title': ['Open', 'Source'],
        'sub': 'PUBLIC REPOS & TOOLS',
        'btn': 'EXPLORE',
        'text_bbox': (65, 40, 175, 190),
        'angle': -14.5,
        'pos': (45, 80),
        'title_size': 21,
        'sub_size': 7.0,
        'line_spacing': 25,
        'mode': 'rotate'
    },
    {
        'id': 'p11_cleaner',
        'title': ['Core Arsenal', '& Skills'],
        'sub': 'SPLUNK · WIRESHARK · AI',
        'btn': 'EXPLORE',
        'text_bbox': (35, 30, 150, 190),
        'angle': 6.0,
        'pos': (40, 52),
        'title_size': 18,
        'sub_size': 6.5,
        'line_spacing': 22,
        'mode': 'rotate'
    },
    {
        'id': 'p12_steps',
        'title': ['Connect &', 'Contact'],
        'sub': 'TENKASI, TAMIL NADU',
        'btn': 'EXPLORE',
        'text_bbox': (35, 25, 150, 175),
        'angle': -4.5,
        'pos': (35, 52),
        'title_size': 18,
        'sub_size': 6.5,
        'line_spacing': 22,
        'mode': 'rotate'
    }
]

def clean_text_region(bgr, y1, x1, y2, x2):
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    mask = np.zeros(bgr.shape[:2], dtype=np.uint8)
    
    # Text is bright in that window
    window = gray[y1:y2, x1:x2]
    local_mask = window > 90
    mask[y1:y2, x1:x2] = (local_mask * 255).astype(np.uint8)
    
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    dilated = cv2.dilate(mask, k)
    
    # Inpaint smoothly
    cleaned = cv2.inpaint(bgr, dilated, 3, cv2.INPAINT_NS)
    return cleaned

def render_fitted_card(spec):
    cid = spec['id']
    orig_path = f'public/projects/{cid}_orig.png'
    out_path = f'public/projects/{cid}.png'
    
    img = cv2.imread(orig_path, cv2.IMREAD_UNCHANGED)
    if img is None:
        print(f"Error reading {orig_path}")
        return None
        
    h, w = img.shape[:2]
    bgr = img[:, :, :3].copy()
    alpha = img[:, :, 3].copy()
    
    # 1. Clean background
    y1, x1, y2, x2 = spec['text_bbox']
    cleaned_bgr = clean_text_region(bgr, y1, x1, y2, x2)
    
    # 2. Render flat typography at 4x
    SCALE = 4
    tw_flat = int((x2 - x1 + 60) * SCALE)
    th_flat = int((y2 - y1 + 60) * SCALE)
    canvas = Image.new('RGBA', (tw_flat, th_flat), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    
    font_title = ImageFont.truetype('C:/Windows/Fonts/GARA.TTF', int(spec['title_size'] * SCALE))
    font_sub = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', int(spec['sub_size'] * SCALE))
    font_btn = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', int((spec['sub_size'] - 1.0) * SCALE))
    
    # Title lines
    pad_left = 15 * SCALE
    curr_y = 10 * SCALE
    for line in spec['title']:
        draw.text((pad_left, curr_y), line, font=font_title, fill=(245, 242, 238, 255))
        curr_y += int(spec['line_spacing'] * SCALE)
        
    curr_y += int(4 * SCALE)
    # Subtitle
    draw.text((pad_left, curr_y), spec['sub'], font=font_sub, fill=(185, 185, 195, 230))
    curr_y += int(14 * SCALE)
    
    # Button
    bw = int(68 * SCALE)
    bh = int(16 * SCALE)
    draw.rounded_rectangle([pad_left, curr_y, pad_left + bw, curr_y + bh],
                           radius=int(8 * SCALE),
                           outline=(140, 140, 150, 200),
                           width=int(1.2 * SCALE))
    draw.text((pad_left + int(14 * SCALE), curr_y + int(3.5 * SCALE)),
              spec['btn'], font=font_btn, fill=(220, 220, 225, 235))
              
    # Downsample with Lanczos
    tw_1x = tw_flat // SCALE
    th_1x = th_flat // SCALE
    text_1x = canvas.resize((tw_1x, th_1x), Image.Resampling.LANCZOS)
    text_np = np.array(text_1x)
    
    # 3. Geometry Transform
    if spec['mode'] == 'curve':
        # Cylindrical curvature along monitor arch
        warped = np.zeros_like(text_np)
        for y in range(th_1x):
            for x in range(tw_1x):
                x_screen = spec['pos'][0] + x
                arch = 13.0 * (1.0 - ((x_screen - 234.0) / 205.0)**2)
                src_y = int(y + arch - 2)
                if 0 <= src_y < th_1x:
                    warped[y, x] = text_np[src_y, x]
    else:
        # Perspective tilt / rotation
        rot_angle = spec['angle']
        rot_pil = text_1x.rotate(-rot_angle, resample=Image.Resampling.BICUBIC, expand=False)
        warped = np.array(rot_pil)
        
    # 4. OLED Bloom
    a_chan = warped[:, :, 3].astype(np.float32) / 255.0
    bloom_a = cv2.GaussianBlur(a_chan, (5, 5), 1.2) * 0.40
    
    # 5. Composite
    tgt_x, tgt_y = spec['pos']
    out_bgr = cleaned_bgr.copy()
    
    for dy in range(th_1x):
        sy = tgt_y + dy
        if sy >= h: break
        for dx in range(tw_1x):
            sx = tgt_x + dx
            if sx >= w: break
            
            fg_a = a_chan[dy, dx]
            bl_a = bloom_a[dy, dx]
            if fg_a > 0.01 or bl_a > 0.01:
                fg_col = warped[dy, dx, :3].astype(np.float32)
                bg_col = out_bgr[sy, sx].astype(np.float32)
                blended = bg_col * (1.0 - fg_a) + fg_col * fg_a + np.array([25, 35, 45], dtype=np.float32) * bl_a
                out_bgr[sy, sx] = np.clip(blended, 0, 255).astype(np.uint8)
                
    out_rgba = cv2.merge([out_bgr[:, :, 0], out_bgr[:, :, 1], out_bgr[:, :, 2], alpha])
    cv2.imwrite(out_path, out_rgba)
    print(f"Rendered & saved {cid}.png ({spec['mode']} angle={spec['angle']}°)")
    return out_rgba

for spec in CARD_SPECS:
    render_fitted_card(spec)

print("All 12 cards rendered with fitted perspective and curvature!")
