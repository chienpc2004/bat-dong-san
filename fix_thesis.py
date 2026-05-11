import re, subprocess, sys

INPUT  = r"C:\Users\Asus TUF\Downloads\full_thesis.md"
OUTPUT_MD  = r"C:\Users\Asus TUF\Downloads\full_thesis_fixed.md"
OUTPUT_DOCX = r"C:\Users\Asus TUF\Downloads\Do-an-Bat-dong-san.docx"
PANDOC = r"C:\Users\Asus TUF\AppData\Local\Pandoc\pandoc.exe"

with open(INPUT, encoding="utf-8") as f:
    content = f.read()

# ── 1. Chuẩn hoá line endings ────────────────────────────────────────────────
content = content.replace('\r\n', '\n').replace('\r', '\n')

# ── 2. Thêm trang bìa + metadata ─────────────────────────────────────────────
title_block = """---
title: "Nghiên cứu và xây dựng hệ thống Cổng thông tin Bất động sản cao cấp HomeOS tích hợp Trí tuệ nhân tạo"
author: "Nhóm nghiên cứu"
date: "2026"
lang: vi
---

\\newpage

"""
content = title_block + content.lstrip()

# ── 3. Thêm ngắt trang trước mỗi CHƯƠNG ─────────────────────────────────────
content = re.sub(
    r'\n(# CHƯƠNG)',
    r'\n\\newpage\n\n\1',
    content
)

# ── 4. Sửa bảng: thêm căn chỉnh cột (alignment markers) ─────────────────────
def fix_table(m):
    lines = m.group(0).strip().split('\n')
    if len(lines) < 2:
        return m.group(0)
    
    # Đếm số cột từ dòng header
    header = lines[0]
    cols = len([c for c in header.split('|') if c.strip() != ''])
    
    # Tạo dòng separator với căn chỉnh đẹp
    sep = '| ' + ' | '.join([':---'] * cols) + ' |'
    
    # Thay dòng separator cũ (dòng có chỉ - và |)
    new_lines = []
    for i, line in enumerate(lines):
        stripped = line.strip()
        if re.match(r'^\|[\s\-\|]+\|$', stripped) and all(c in '-| ' for c in stripped):
            new_lines.append(sep)
        else:
            new_lines.append(line)
    return '\n'.join(new_lines)

content = re.sub(
    r'(\|[^\n]+\|\n\|[\-\| ]+\|\n(?:\|[^\n]+\|\n?)*)',
    fix_table,
    content
)

# ── 5. Đổi tên nhãn cho các biểu đồ ASCII ─────────────────────────────────
# Thêm caption dạng "**Hình X.X: Mô tả**" trước các code block có sơ đồ
diagram_labels = {
    'Người dùng truy cập URL': '**Hình 2.1: Luồng xử lý Single Page Application (SPA)**',
    'TẦNG TRÌNH BÀY': '**Hình 3.1: Kiến trúc N-Tier của hệ thống HomeOS**',
    'Yêu cầu đến API': '**Hình 3.2: Luồng xác thực đa tầng (JWT + Firebase)**',
    'Member điền form đăng tin': '**Hình 3.3: Luồng kiểm duyệt bài đăng**',
    'Member đăng nhập và vào trang chủ': '**Hình 3.4: Luồng gợi ý AI (AI Recommendation Flow)**',
    'Admin cập nhật giá': '**Hình 3.5: Luồng thông báo giảm giá (Price Alert)**',
    '/ (Trang chủ': '**Hình 3.6: Cây điều hướng (Navigation Tree)**',
    'project-root/': '**Hình 4.1: Cấu trúc thư mục dự án**',
}

for keyword, label in diagram_labels.items():
    # Tìm code block chứa keyword và thêm label phía trước
    pattern = r'(```[^\n]*\n)((?:(?!```).|\n)*?' + re.escape(keyword) + r'(?:(?!```).|\n)*?)(```)'
    def add_label(m, lbl=label):
        return lbl + '\n\n' + m.group(0)
    # Chỉ thêm nếu chưa có label
    if label not in content:
        content = re.sub(pattern, add_label, content, count=1)

# ── 6. Thêm caption cho các bảng ERD schema (code block schema) ──────────────
schema_labels = {
    'User {': '**Bảng 3.1: Schema bảng User**',
    'Property {': '**Bảng 3.2: Schema bảng Property**',
    'Notification {': '**Bảng 3.3: Schema bảng Notification**',
    'Conversation {': '**Bảng 3.4: Schema bảng Conversation & ChatMessage**',
    'Wishlist {': '**Bảng 3.5: Schema bảng Wishlist**',
    'User  1──*': '**Hình 3.7: Quan hệ giữa các bảng trong CSDL**',
}

for keyword, label in schema_labels.items():
    pattern = r'(```[^\n]*\n)((?:(?!```).|\n)*?' + re.escape(keyword) + r'(?:(?!```).|\n)*?)(```)'
    def add_schema_label(m, lbl=label):
        return lbl + '\n\n' + m.group(0)
    if label not in content:
        content = re.sub(pattern, add_schema_label, content, count=1)

# ── 7. Thêm mục lục ───────────────────────────────────────────────────────────
toc_marker = "\\newpage\n\n# MỤC LỤC\n\n*Mục lục được tạo tự động bởi pandoc*\n\n\\newpage\n\n"
# Chèn sau trang bìa (sau --- block đầu tiên)
content = re.sub(
    r'(---\n\n\\newpage\n\n)',
    r'\1' + toc_marker,
    content,
    count=1
)

# ── 8. Ghi file markdown đã sửa ──────────────────────────────────────────────
with open(OUTPUT_MD, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"✅ Đã tạo: {OUTPUT_MD}")

# ── 9. Chạy pandoc để xuất .docx ─────────────────────────────────────────────
cmd = [
    PANDOC,
    OUTPUT_MD,
    '-o', OUTPUT_DOCX,
    '--from', 'markdown',
    '--to', 'docx',
    '--toc',
    '--toc-depth=3',
    '--number-sections',
    '--standalone',
    '--highlight-style=tango',
]

result = subprocess.run(cmd, capture_output=True, text=True)
if result.returncode == 0:
    print(f"✅ Đã xuất DOCX: {OUTPUT_DOCX}")
else:
    print(f"❌ Lỗi pandoc:\n{result.stderr}")
    sys.exit(1)
