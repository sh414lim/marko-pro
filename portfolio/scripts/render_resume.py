"""Render the website's canonical resume data using PyMuPDF and a CJK TrueType font."""
from pathlib import Path
import json
import sys
import fitz

data = json.loads(sys.stdin.read())
root = Path(__file__).resolve().parents[1]
font_candidates = [
    Path('/System/Library/Fonts/Supplemental/Arial Unicode.ttf'),
    Path('/usr/share/fonts/truetype/noto/NotoSansKR-Regular.ttf'),
]
font_path = next((p for p in font_candidates if p.is_file()), None)
if font_path is None:
    raise SystemExit('Install a Korean TrueType font and add its path to font_candidates.')
font = fitz.Font(fontfile=str(font_path))
document = fitz.open()
INK = (0.09, 0.14, 0.22)
SLATE = (0.31, 0.37, 0.45)
BLUE = (0.19, 0.34, 0.76)
LINE = (0.85, 0.88, 0.92)
PALE = (0.94, 0.96, 0.99)
W, H = fitz.paper_size('a4')
M = 43
CW = W - M * 2


def page():
    p = document.new_page(width=W, height=H)
    p.insert_font(fontname='CJK', fontfile=str(font_path))
    return p


def wrap(value, width, size):
    lines = []
    for paragraph in value.split('\n'):
        current = ''
        for char in paragraph:
            if current and font.text_length(current + char, fontsize=size) > width:
                # Keep words together where possible without sacrificing Korean wrapping.
                split = current.rfind(' ')
                if split > len(current) * 0.55:
                    lines.append(current[:split])
                    current = current[split + 1:] + char
                else:
                    lines.append(current)
                    current = char.lstrip()
            else:
                current += char
        lines.append(current)
    return lines


def text(p, value, x, y, width=CW, size=10, color=INK, leading=None):
    leading = leading or size * 1.65
    for line in wrap(value, width, size):
        p.insert_text((x, y + size), line, fontname='CJK', fontsize=size, color=color)
        y += leading
    return y


def rule(p, y):
    p.draw_line((M, y), (W - M, y), color=LINE, width=0.6)


def label(p, value, x, y, width=CW):
    return text(p, value, x, y, width, 8.3, BLUE, 13)


def link(p, caption, uri, x, y):
    end = text(p, caption, x, y, CW, 8.5, BLUE)
    width = font.text_length(caption, fontsize=8.5)
    p.insert_link({'kind': fitz.LINK_URI, 'from': fitz.Rect(x, y, x + width, end), 'uri': uri})
    return end


profile = data['profile']
p = page()
y = label(p, 'SOFTWARE ENGINEER / RESUME', M, 38)
y = text(p, profile['name'], M, y + 12, size=29, leading=40)
y = text(p, profile['role'] + '  |  Applied AI / Full-stack Engineer', M, y + 1, size=11, color=BLUE)
y += 7
link(p, profile['email'], 'mailto:' + profile['email'], M, y)
link(p, 'github.com/sh414lim', 'https://github.com/sh414lim', 185, y)
y = link(p, 'marko-pro.vercel.app', 'https://marko-pro.vercel.app', 385, y)
rule(p, y + 10)
y = text(p, profile['intro'], M, y + 23, size=9.5, color=SLATE, leading=15)
y = label(p, 'EXPERIENCE', M, y + 18)
for job in data['experience']:
    y += 11
    y = text(p, job['company'] + '  /  ' + job['role'], M, y, size=11, leading=17)
    period = job['start'].replace('-', '.') + ' - ' + (job.get('end', '').replace('-', '.') if job.get('end') else '현재')
    y = text(p, period, M, y + 1, size=8, color=SLATE, leading=13)
    for work in job['work']:
        y = text(p, '· ' + work['name'] + ' - ' + work['description'], M + 3, y + 4, CW - 3, 8.7, SLATE, 13.5)
    y += 3
y = label(p, 'TECHNOLOGY', M, y + 14)
y = text(p, 'React · Next.js · Flutter · Python/FastAPI · Node.js · GPT/Codex SDK\nHTTP/WebSocket · SQLite · Supabase/PostgreSQL · Spring/MyBatis · Docker/Compose · CI · Vercel', M, y + 5, size=8.5, color=SLATE, leading=14)
y = label(p, 'EDUCATION', M, y + 12)
education = data['education']
y = text(p, education['school'] + '  /  ' + education['major'] + '  /  ' + education['period'], M, y + 5, size=8.5, color=SLATE)
if y > H - 48:
    raise SystemExit(f'Resume content overflows page: {y}')

for i, project in enumerate(data['featured'], 1):
    p = page()
    y = label(p, f'PROJECT {i:02d} / ' + project['kind'], M, 40)
    y = text(p, project['name'], M, y + 13, size=25, leading=35)
    y = text(p, project['summary'], M, y + 5, size=10, color=SLATE, leading=16.5)
    y += 18
    rule(p, y)
    top = y + 20
    left_width = 326
    right_x = M + left_width + 25
    right_width = W - M - right_x
    y = label(p, '문제와 담당 범위', M, top)
    y = text(p, project['problem'] + '\n' + project['role'], M, y + 6, left_width, 9.2, SLATE, 15.3)
    y = label(p, '설계와 구현', M, y + 18)
    y = text(p, project['architecture'], M, y + 6, left_width, 9.2, SLATE, 15.3)
    for decision in ([] if project.get('modules') or project.get('engineering') else project.get('decisions', [])[:2]):
        y = text(p, decision['title'], M, y + 12, left_width, 9, BLUE, 14)
        y = text(p, decision['description'], M, y + 4, left_width, 8.7, SLATE, 14.5)
    visual_end = top
    if project.get('image'):
        image = project['image']
        image_height = min(210 if project.get('engineering') else 265, right_width * image['height'] / image['width'])
        p.insert_image(fitz.Rect(right_x, top, right_x + right_width, top + image_height), filename=str(root / 'public' / image['src'].lstrip('/')), keep_proportion=True)
        visual_end = text(p, image['caption'], right_x, top + image_height + 9, right_width, 7, SLATE, 11.5)
    else:
        for n, step in enumerate(project['flow'], 1):
            p.draw_rect(fitz.Rect(right_x, visual_end, W - M, visual_end + 48), color=LINE, fill=PALE, width=0.7)
            text(p, f'{n:02d}  {step}', right_x + 8, visual_end + 10, right_width - 16, 8, BLUE, 13)
            visual_end += 65
        visual_end = text(p, project.get('visualCaption', '서비스 구성도'), right_x, visual_end, right_width, 7, SLATE, 11.5)
    visual_end = label(p, 'TECHNOLOGY', right_x, visual_end + 20, right_width)
    visual_end = text(p, '\n'.join(project['tech']), right_x, visual_end + 6, right_width, 7.5, SLATE, 13)
    y = max(y, visual_end, top + 280)
    y = label(p, '구현·검증 결과', M, y + 21)
    for check in (project['checks'][:2] if project.get('modules') or project.get('engineering') else project['checks']):
        y = text(p, check['title'], M, y + 8, size=9, color=BLUE, leading=14)
        y = text(p, check['description'], M, y + 3, size=8.8, color=SLATE, leading=14.5)
    if project.get('scope'):
        y = text(p, project['scope'], M, y + 15, size=8, color=SLATE, leading=13)
    y = link(p, '웹 상세 사례 보기  /  marko-pro.vercel.app/work/' + project['id'], 'https://marko-pro.vercel.app/work/' + project['id'], M, y + 15)
    if y > H - 48:
        raise SystemExit(f'Project {project["id"]} overflows page: {y}')
    if project.get('modules'):
        p = page()
        y = label(p, 'TIMEFIT / PRODUCT OWNERSHIP & CAPABILITIES', M, 40)
        y = text(p, '현장 답사부터 전체 기능 개발까지', M, y + 14, size=22, leading=32)
        stage_top = y + 15
        gap = 16
        col_width = (CW - gap * 2) / 3
        stage_bottom = stage_top
        for n, stage in enumerate(project['lifecycle']):
            x = M + (n % 3) * (col_width + gap)
            sy = stage_top + (n // 3) * 82
            sy = label(p, f'{n+1:02d}  ' + stage['title'], x, sy, col_width)
            sy = text(p, stage['description'], x, sy + 5, col_width, 7.7, SLATE, 12.3)
            stage_bottom = max(stage_bottom, sy)
        y = label(p, '전체 제품 기능', M, max(stage_top + 165, stage_bottom) + 18)
        modules_top = y + 12
        gap = 18
        col_width = (CW - gap) / 2
        max_end = modules_top
        for n, module in enumerate(project['modules']):
            x = M + (n % 2) * (col_width + gap)
            sy = modules_top + (n // 2) * 72
            p.draw_line((x, sy), (x + col_width, sy), color=LINE, width=0.6)
            sy = text(p, f'{n+1:02d}  ' + module['name'], x, sy + 8, col_width, 9.1, BLUE, 14)
            sy = text(p, ' · '.join(module['items']), x, sy + 4, col_width, 7.9, SLATE, 12.3)
            max_end = max(max_end, sy)
        y = link(p, '제품 전체 사례  /  marko-pro.vercel.app/work/timefit-web', 'https://marko-pro.vercel.app/work/timefit-web', M, max_end + 17)
        if y > H - 48:
            raise SystemExit(f'Product capabilities overflow page: {y}')
    if project.get('engineering'):
        details = project['engineering']
        p = page()
        y = label(p, 'TIMEFIT AX / FULL-STACK ENGINEERING', M, 40)
        y = text(p, '앱·GPT SDK·자체 서버 구축·통신 개발', M, y + 14, size=20, leading=30)
        y = text(p, details['intro'], M, y + 10, size=9.2, color=SLATE, leading=15)
        y = text(p, 'Flutter 앱 → Python AX 서버 → GPT/Codex SDK → 앱 응답·저장·복원', M, y + 14, size=8.5, color=BLUE, leading=14)
        y += 20
        gap = 20
        col_width = (CW - gap) / 2
        for start in range(0, len(details['areas']), 2):
            row_end = y
            for column, area in enumerate(details['areas'][start:start + 2]):
                x = M + column * (col_width + gap)
                p.draw_line((x, y), (x + col_width, y), color=LINE, width=0.6)
                sy = text(p, f'{start+column+1:02d}  ' + area['name'], x, y + 9, col_width, 10, BLUE, 15)
                sy = text(p, area['description'], x, sy + 5, col_width, 8.3, SLATE, 13)
                for item in area['items']:
                    sy = text(p, '· ' + item, x, sy + 4, col_width, 8, SLATE, 12.5)
                row_end = max(row_end, sy)
            y = row_end + 19
        y = text(p, '직접 구축한 서버의 기동·상태·WebSocket 응답·컨테이너 재시작을 점검하고, 별도의 앱 통합 검증에서 실제 모델 응답과 추가 호출 없는 대화 복원을 대조했습니다.', M, y + 2, size=8.3, color=SLATE, leading=13)
        y = link(p, 'AX 전체 사례  /  marko-pro.vercel.app/work/timefit-ax', 'https://marko-pro.vercel.app/work/timefit-ax', M, y + 12)
        if y > H - 48:
            raise SystemExit(f'AX engineering content overflows page: {y}')

for i, p in enumerate(document):
    rule(p, H - 35)
    text(p, '임성환 · 풀스택·AX 개발자  /  2026.12', M, H - 28, size=7, color=SLATE)
    text(p, f'{i + 1:02d} / {len(document):02d}', W - M - 42, H - 28, 42, 7, SLATE)
document.set_metadata({'title': '임성환 | 풀스택·AX 개발자 이력서·포트폴리오', 'author': '임성환', 'subject': '경력, 운영 SaaS, Flutter 및 Applied AI 프로젝트'})
document.subset_fonts()
output = root / 'public/resume/sung-hwan-lim.pdf'
document.save(output, garbage=4, deflate=True)
print(f'Rendered {len(document)} pages: {output}')
