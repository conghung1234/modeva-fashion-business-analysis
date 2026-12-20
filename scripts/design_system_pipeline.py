"""Native SVG identity, tokens and design documentation. Not application code."""
import argparse
import hashlib
from html import escape
import json
from pathlib import Path
import xml.etree.ElementTree as ET

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen

ROOT=Path(__file__).resolve().parents[1]
FOLDER=ROOT/'designs/design-system'
def read(name):return json.loads((FOLDER/name).read_text(encoding='utf-8'))
def require(ok,message):
    if not ok:raise ValueError(message)
def luminance(value):
    parts=[int(value[i:i+2],16)/255 for i in (1,3,5)]
    r,g,b=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in parts]
    return .2126*r+.7152*g+.0722*b
def contrast(a,b):
    x,y=sorted([luminance(a),luminance(b)]);return (y+.05)/(x+.05)


def validate(tokens,components,logo,fonts):
    require(tokens['status']=='Draft-Proposed' and 'Simulated' in tokens['evidence_type'],'Design evidence required')
    require(tokens['brand']=='MODEVA — Fashion Commerce & Store Operations','Identity mismatch')
    ratios=[]
    for pair in tokens['contrast_pairs']:
        value=contrast(tokens['colors'][pair['foreground']],tokens['colors'][pair['background']])
        require(value>=pair['minimum'],'Insufficient contrast: '+pair['use'])
        ratios.append({**pair,'ratio':round(value,3),'result':'Passed'})
    require(tokens['interaction']['target_px']>=44,'MODEVA proposed target below44')
    require(list(tokens['breakpoints_px'].values())==sorted(set(tokens['breakpoints_px'].values())),'Breakpoint order/uniqueness')
    names=[c['name'] for c in components['components']]
    require(len(names)==len(set(names))==18,'Exactly18 distinct component families')
    require(all(c['contract'] and c['accessibility'] and c['states'] for c in components['components']),'Incomplete component contract')
    require(logo['wordmark']['text']=='MODEVA' and len(logo['mark']['strokes'])==2,'Logo source drift')
    for item in fonts['assets']:
        path=FOLDER/item['file'];require(path.exists(),'Missing licensed font asset')
        require(hashlib.sha256(path.read_bytes()).hexdigest()==item['sha256'],'Font asset integrity drift')
    sample='Áo sơ mi Đủ bán tại cửa hàng Đang xác minh ẮẰẲẴẶ ẾỀỂỄỆ ƠƯăđêôơư'
    for item in fonts['assets']:
        if not item['file'].endswith('.ttf'):continue
        cmap=TTFont(FOLDER/item['file']).getBestCmap()
        require(all(ord(ch) in cmap for ch in sample),'Vietnamese glyph missing')
        if item['family']=='bevietnampro':require(0x20ab in cmap,'Money font lacks dong symbol')
    return ratios


def logo_svg(source,color,mark_only=False):
    font=TTFont(FOLDER/source['wordmark']['font_file'])
    if 'fvar' in font:font=instantiateVariableFont(font,{'wght':source['wordmark']['weight']},inplace=False)
    glyphs=font.getGlyphSet();cmap=font.getBestCmap();scale=source['wordmark']['font_size']/font['head'].unitsPerEm
    x=116;paths=[]
    if not mark_only:
        for ch in source['wordmark']['text']:
            name=cmap[ord(ch)];pen=SVGPathPen(glyphs);glyphs[name].draw(pen)
            paths.append(f'<path d="{pen.getCommands()}" transform="translate({x:.3f} 62) scale({scale:.6f} {-scale:.6f})" fill="{color}"/>')
            x+=(font['hmtx'].metrics[name][0]+source['wordmark']['tracking_units'])*scale
    width=80 if mark_only else round(x+16)
    svg=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 80" role="img" aria-labelledby="title desc">',
         '<title id="title">MODEVA</title><desc id="desc">Original folded M mark and MODEVA wordmark. Fashion Commerce and Store Operations.</desc>']
    for stroke in source['mark']['strokes']:
        svg.append('<polyline points="'+' '.join(f'{x},{y}' for x,y in stroke)+f'" fill="none" stroke="{color}" stroke-width="{source["mark"]["stroke_width"]}" stroke-linejoin="miter"/>')
    svg+=paths+['</svg>',''];return '\n'.join(svg).encode('utf-8')


def token_css(tokens):
    lines=['/* Generated design tokens, not a running application. */',':root {']
    for key,value in tokens['colors'].items():lines.append('  --'+key.replace('_','-')+': '+value+';')
    for value in tokens['spacing_px']:lines.append(f'  --space-{value}: {value}px;')
    for key,value in tokens['radii_px'].items():lines.append(f'  --radius-{key}: {value}px;')
    lines+=['  --font-body: "Be Vietnam Pro", Arial, sans-serif;','  --font-display: "Lora", "Be Vietnam Pro", serif;',
            f'  --target: {tokens["interaction"]["target_px"]}px;',f'  --duration: {tokens["interaction"]["duration_ms"]}ms;',
            f'  --content-max: {tokens["layout"]["max_width_px"]}px;','}','']
    return '\n'.join(lines).encode('utf-8')


def guide(tokens,components,ratios):
    rows=['# MODEVA — Design System v0.1','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-106 |','| Phần / trạng thái | P07-01 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |','','[Mở component gallery](index.html) · [Token source](tokens.json) · [Component contracts](components.json) · [Logo source](logo-source.json) · [Asset credits](ASSET_CREDITS.md). Đây là tài liệu thiết kế HTML/CSS và mẫu tương tác cục bộ, chưa ứng dụng MODEVA hoặc demo UI–API–database.','','## Hướng nhận diện','','Trắng/đen/kem, nhiều khoảng thở, đường nét gọn. Lora cho tiêu đề mang sắc thái thời trang; Be Vietnam Pro cho nội dung, số và thao tác tiếng Việt. Không dùng toàn chữ hoa ở nội dung dài. Icon chỉ bổ trợ nhãn; trạng thái nghiệp vụ rõ bằng chữ, không chỉ màu hoặc chuyển động. Khu khách ưu tiên khám phá/chọn SKU/tổng; vận hành ưu tiên queue, bảng, nguồn/mốc và action đúng quyền. Không sao chép bố cục/logo thương hiệu khác.','','Logo là cấu trúc M gấp nếp tự vẽ từ tọa độ, wordmark MODEVA được xuất đường nét từ Lora500 có license. [Logo ink](assets/logo-ink.svg) · [Logo reverse](assets/logo-reverse.svg) · [Mark](assets/mark-ink.svg) · [Mark reverse](assets/mark-reverse.svg). SVG giữ nền trong suốt; không kéo méo/đổi nét/thêm bóng hoặc đặt trên ảnh thiếu nền đỡ. Clear space20 đơn vị trên lưới80; min mark24px/lockup144px là lựa chọn thiết kế cần thử ở UI thực. Tên truy cập MODEVA; icon trang trí cạnh chữ phải aria-hidden.','','## Tokens và tương phản','','Màu trung tính làm nền; xanh/lục/vàng/đỏ chỉ phản hồi ngữ nghĩa. Border nhạt chỉ chia vùng trang trí, input boundary dùng border-strong. Disabled không được dùng làm text thông tin hoạt động. Focus xanh3px, offset3px, không bị header/footer che.','','| Token | Hex |','|---|---|']
    rows += [f'| `{key}` | `{value}` |' for key,value in tokens['colors'].items()]
    rows += ['','| Cặp sử dụng | Contrast tính từ sRGB | Ngưỡng kiểm |','|---|---|---|']
    rows += [f"| {p['use']} | {p['ratio']}:1 | {p['minimum']}:1 |" for p in ratios]
    rows += ['','Các ngưỡng text thường4.5:1, text lớn3:1 và non-text cần3:1 theo phạm vi áp dụng của WCAG. Đây là kiểm cặp token, chưa kết luận toàn ứng dụng đạt WCAG AA. [W3C contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). MODEVA chọn target44px mặc định; WCAG2.5.8 AA tối thiểu24px có ngoại lệ, không gọi44px là mức AA bắt buộc. [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).','','## Typography, responsive và nội dung Việt','','Body16px/line-height1.65; UI14px/1.5; caption12px chỉ thông tin phụ. H1 Lora64px desktop/36px mobile; body/title có thể phóng to, không chặn zoom. Be Vietnam Pro400/500/600 được self-host; Lora variable dùng display400/500. Đã kiểm glyph tiếng Việt mẫu; Lora thiếu U+20AB nên tiền và ký hiệu ₫ dùng Be Vietnam Pro, không để giá phụ thuộc display font. Không tuyên bố mọi tổ hợp Unicode đã được kiểm.','','Spacing4/8/12/16/24/32/48/64/96px; radius2/6/12px, badge pill. Grid4/8/12 cột, mobile dưới640px, tablet640…1023px, desktop từ1024px, wide1440px; max content1320px. Gutter16/24/48px. Đây là quyết định responsive Proposed, không tỷ lệ thiết bị khảo sát. Bảng dài cuộn trong vùng có nhãn; trang không cuộn ngang tại320 CSS px. [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).','','Tiền nhận từ decimal string và định dạng vi-VN/VND bằng BigInt trong mẫu, ví dụ299.000 ₫; không float phép tính tiền. Quantity nguyên, zero khác thiếu nguồn; phí/rounding/window/TTL chưa chốt không tự điền0 hoặc số ngày. Địa chỉ tách thông tin hiện hành và snapshot, form không tự đổi địa giới/danh tính theo suy đoán. Thời gian hiển thị có nhãn nguồn/mốc, timezone chưa chốt giữ Proposed; không dùng giờ nhập thay giờ thực xảy ra. Nội dung action dùng tiếng Việt dễ hiểu: “Xem lại tổng”, “Tra kết quả”, “Gửi yêu cầu”; không lộ callback/transaction/collection trong luồng khách.','','## Thành phần và hợp đồng','','| Thành phần | States | Hành vi nghiệp vụ | Accessibility |','|---|---|---|---|']
    rows += [f"| {c['name']} | {c['states']} | {c['contract']} | {c['accessibility']} |" for c in components['components']]
    rows += ['','## Tương tác và giới hạn kiểm','','Gallery chỉ minh họa nhập lỗi, chọn size/lượng, tabs và mở/đóng dialog/drawer; không login, gửi đơn, ghi kho/tiền, gọi HTTP/API hoặc lưu PII. Nút mẫu có phản hồi cục bộ mô tả mẫu, không toast giả giao dịch thành công. Mọi màn thực tế phải giữ role/capability/object/field/mốc/version/policy ở server; ẩn menu/disabled chỉ là phản hồi UI. Admin technical không tự duyệt hoàn/điều chỉnh tồn.','','Keyboard/native semantics, focus order/return, Escape và không trap ngoài modal; giảm chuyển động theo prefers-reduced-motion. Target44px cho control chính, form có label/hint/error và không chặn paste/auth assist. Loading có text, empty cần dữ liệu đọc thành công, denied/conflict/pending có lý do/bước tiếp phù hợp. [Focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), [Accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html). Đây là tiêu chí thiết kế; test screen reader/user thực và product UX/UAT vẫn Not Run.','','Logo/token/CSS là hiện vật thiết kế có thể chỉnh sửa, không app bootstrap. Chưa chọn/cài framework, versions hoặc chuyển sang P07-02. Payment/carrier vẫn mock; API P06-05/06 Planned, cần bổ sung trước gate8/code.','']
    return '\n'.join(rows).encode('utf-8')


def credits(fonts):
    rows=['# MODEVA — Asset credits','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-107 |','| Phần / trạng thái | P07-01 / Design assets / Draft-Proposed |','','## Nguồn được dùng','','| Asset local | Nguồn và quyền sử dụng |','|---|---|','| Logo/monogram SVG | Tọa độ gốc của dự án trong [logo-source.json](logo-source.json), tạo với AI hỗ trợ; không dùng logo có sẵn của hãng thời trang khác. Wordmark outline từ Lora có OFL; output chữ được vẽ không là font software đã sửa |','| Icon/UI geometry và motif gấp nếp | SVG/CSS gốc của dự án trong gallery; không package icon hoặc stock illustration bên ngoài |']
    for item in fonts['assets']:
        rows.append(f"| [{Path(item['file']).name}]({item['file']}) | [{item['family']} / nguồn]({item['source']}); {item['license']}; git blob `{item['git_blob']}` |")
    rows += ['','Font binary giữ nguyên, kèm đủ copyright/OFL, không bán riêng font hoặc ngầm đổi license; [font-assets.json](font-assets.json) lưu SHA-256 kiểm tính toàn vẹn và blob nguồn. Be Vietnam Pro tác giả dự án Be Vietnam Pro; Lora tác giả dự án Lora, thông tin chính xác trong hai OFL đi kèm. Chỉ dùng4 font file cần thiết, không tải từ CDN khi mở gallery.','','Không dùng ảnh khách/staff thật, ảnh sản phẩm lấy từ thương hiệu khác hoặc ảnh stock thiếu giấy phép. Motif trong gallery là hình học minh họa, không ảnh một sản phẩm thật đang bán. Ảnh thời trang cho mockup phần sau chưa chọn/chưa có; phải bổ sung nguồn/license riêng khi sử dụng. Không tạo nguồn/URL hoặc giấy phép giả.','','## Tài liệu tham khảo','','[WCAG2.2](https://www.w3.org/TR/WCAG22/) và các trang Understanding được link tại [Design System](DESIGN_SYSTEM.md) để đối chiếu mục tiêu accessibility. Đây là nguồn tham khảo chuẩn, không bằng chứng ứng dụng đã đạt chuẩn. Không sao chép nguyên văn bài hướng dẫn vào UI.','']
    return '\n'.join(rows).encode('utf-8')


def outputs():
    tokens=read('tokens.json');components=read('components.json');logo=read('logo-source.json');fonts=read('font-assets.json')
    ratios=validate(tokens,components,logo,fonts)
    out={FOLDER/'tokens.css':token_css(tokens),FOLDER/'DESIGN_SYSTEM.md':guide(tokens,components,ratios),FOLDER/'ASSET_CREDITS.md':credits(fonts),
         FOLDER/'contrast-check.json':(json.dumps(dict(scope='Token pairs only; not full WCAG conformance',pairs=ratios),ensure_ascii=False,indent=2)+'\n').encode('utf-8')}
    for variant,color in [('ink',tokens['colors']['ink']),('reverse',tokens['colors']['surface'])]:
        for prefix,mark_only in [('logo',False),('mark',True)]:out[FOLDER/'assets'/(prefix+'-'+variant+'.svg')]=logo_svg(logo,color,mark_only)
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');a=p.parse_args()
    out=outputs()
    for path,content in out.items():
        if path.suffix=='.svg':ET.fromstring(content)
        if a.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale design asset: '+str(path))
    print(f'Passed14 contrast pairs,18 component contracts,4 font files/glyph specimen/licenses and {len(out)} deterministic design views. Not application/WCAG conformance tests.')


if __name__=='__main__':main()
