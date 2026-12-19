"""Export the fixed, local readWebsiteReport() projection as a PDF (no browser).

From the workspace root, using the project venv and Node on PATH:
  ./.venv/Scripts/python.exe scopesight-console/scripts/export-website-report.py [--replace]
Creates reports/website-security-review.pdf in the app. Existing files are refused
unless --replace is explicit and the regular file carries this exporter's marker.
Requires pypdf 7.4 (including its bundled standard-font metrics). No downloads.
"""

import argparse
import io
import json
import math
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import threading
import unicodedata
from urllib.parse import urlsplit

from pypdf import PdfWriter
from pypdf._codecs.core_font_metrics import CORE_FONT_METRICS
from pypdf.generic import (
    ArrayObject as Array, BooleanObject, DecodedStreamObject, DictionaryObject,
    Fit, NameObject as Name, NumberObject as Number, TextStringObject as Text,
)

APP = Path(__file__).absolute().parents[1]
OUTPUT = APP / 'reports' / 'website-security-review.pdf'
NODE_PROGRAM = "import { readWebsiteReport } from './lib/website-report.mjs'; console.log(JSON.stringify(readWebsiteReport()))"
MAX_JSON, TIMEOUT, MAX_PAGES = 512 * 1024, 20, 300
TITLE = 'Website security review'
HEADER = '%PDF-1.7\n%ScopeSight: generated website-security-review v1'


class ExportError(ValueError):
    pass


def require(ok, reason):
    if not ok:
        raise ExportError(reason)


def projection():
    node = shutil.which('node')
    require(node, 'Node was not found on PATH.')
    # Do not inherit preload modules, debugging or logging options from NODE_*.
    env = {k: v for k, v in os.environ.items() if not k.upper().startswith('NODE_')}
    with subprocess.Popen([node, '--input-type=module', '-e', NODE_PROGRAM], cwd=APP,
                          env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL) as child:
        deadline = threading.Timer(TIMEOUT, child.kill)
        deadline.start()
        try:
            data = child.stdout.read(MAX_JSON + 1)
            require(len(data) <= MAX_JSON, 'Report projection exceeds the 512 KiB limit.')
            require(child.wait() == 0, 'Local report projection failed or timed out.')
        finally:
            deadline.cancel()
            if child.poll() is None:
                child.kill()
    try:
        return json.loads(data.decode('utf-8'))
    except (UnicodeError, ValueError, RecursionError) as exc:
        raise ExportError('No valid JSON report was returned.') from exc


# No external PDF actions. Only display static HTTPS documentation addresses from
# recognized publishers. Unknown references retain their id and title, not their URL.
DOC_HOSTS = frozenset('owasp.org asvs.owasp.org cheatsheetseries.owasp.org developer.mozilla.org '
                      'www.w3.org www.rfc-editor.org datatracker.ietf.org csrc.nist.gov '
                      'nvlpubs.nist.gov www.cisa.gov web.dev developer.chrome.com '
                      'helpx.adobe.com '.split())


def reference_address(value):
    if not isinstance(value, str) or not re.fullmatch(r'https://[a-zA-Z0-9.-]+/[a-zA-Z0-9._~/#-]*', value):
        return None
    parts = urlsplit(value)
    if parts.hostname in DOC_HOSTS and '//' not in parts.path and '..' not in parts.path:
        return value
    return None


# Neutralize ordinary hostnames too: some viewers create their own clickable
# links from plain text. Never interpolate report text as PDF markup/operators.
DOMAIN = (r'(?:(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.){1,16}[a-z]{2,63}'
          r'|(?:[0-9]{1,3}\.){3}[0-9]{1,3})\b')
LOCATOR = re.compile(r'(?:\b[a-z][a-z0-9+.\-]{0,31}://|//|\\\\|\b(?:mailto|file|data|javascript|tel):)\S*'
                     r'|\b' + DOMAIN + r'(?=[:/#?@])\S*', re.I)
HOST = re.compile(r'\b' + DOMAIN, re.I)


def prose(value):
    require(isinstance(value, str), 'Expected a report text field.')
    value = unicodedata.normalize('NFC', value)
    value = ''.join(' ' if c.isspace() else c for c in value if c.isspace() or not unicodedata.category(c).startswith('C'))
    value = HOST.sub(lambda m: m[0].replace('.', '[.]'), LOCATOR.sub('[address omitted]', value))
    return ' '.join(value.split()) or 'Not provided'


def describe(value, depth=0):
    """Overview, coverage dates and source details may be structured or scalar."""
    require(depth <= 12, 'Report field is nested too deeply.')
    if isinstance(value, dict):
        return '; '.join(f'{prose(k)}: {describe(v, depth + 1)}' for k, v in value.items()) or 'None listed'
    if isinstance(value, list):
        return '; '.join(describe(v, depth + 1) for v in value) or 'None listed'
    if value is None:
        return 'Not available'
    if isinstance(value, bool):
        return 'Yes' if value else 'No'
    if isinstance(value, (float, int)):
        require(math.isfinite(value), 'Invalid numeric report value.')
        return str(value)
    return prose(value)


def record(obj, fields):
    require(isinstance(obj, dict) and all(k in obj for k in fields.split()), 'Missing report fields.')
    return obj


def items(value):
    require(isinstance(value, list), 'Expected a report list.')
    return value


def sections(report):
    record(report, 'scope importedAt overview sources controls references method')
    require(report['scope'] and items(report['controls']), 'No scoped website control report is available.')
    yield 'H1', TITLE
    yield 'P', 'Scope: ' + describe(report['scope'])
    yield 'P', 'Imported at: ' + describe(report['importedAt'])
    yield 'H2', 'Overview'
    overview = report['overview']
    for entry in overview if isinstance(overview, list) and overview else [overview]:
        yield 'P', describe(entry)
    yield 'H2', 'Sources'
    for s in items(report['sources']):
        record(s, 'id label available sha256 dates detail')
        yield 'H3', f"{prose(s['id'])}: {prose(s['label'])}"
        yield 'P', 'Available: ' + describe(s['available'])
        yield 'P', 'Dates: ' + describe(s['dates'])
        yield 'P', 'Detail: ' + describe(s['detail'])
        if s['sha256']:
            require(isinstance(s['sha256'], str) and re.fullmatch('[0-9A-Fa-f]{64}', s['sha256']), 'Invalid source SHA-256.')
            yield 'Label', 'SHA-256'
            yield 'Hash', s['sha256']
        else:
            yield 'P', 'SHA-256: Not available'
    if not report['sources']:
        yield 'P', 'None listed'
    yield 'H2', 'Controls'
    for c in report['controls']:
        record(c, 'id area status evidence observation limitation owner next refIds')
        yield 'H3', f"{prose(c['id'])}: {prose(c['area'])}"
        yield 'P', 'Status: ' + prose(c['status'])
        yield 'P', 'Observation: ' + prose(c['observation'])
        for e in items(c['evidence']):
            yield 'P', 'Evidence: ' + prose(e)
        if not c['evidence']:
            yield 'P', 'Evidence: None listed'
        for field, label in [('limitation', 'Limitation'), ('owner', 'Owner'), ('next', 'Next step')]:
            yield 'P', f'{label}: {prose(c[field])}'
        yield 'P', 'References: ' + (', '.join(prose(v) for v in items(c['refIds'])) or 'None listed')
    yield 'H2', 'References'
    for r in items(report['references']):
        record(r, 'id title url')
        yield 'P', f"{prose(r['id'])}: {prose(r['title'])}"
        yield 'P', reference_address(r['url']) or 'Reference address omitted'
    if not report['references']:
        yield 'P', 'None listed'
    yield 'H2', 'Method'
    for m in items(report['method']):
        yield 'P', prose(m)
    if not report['method']:
        yield 'P', 'None listed'


def obj(**fields):
    return DictionaryObject({Name('/' + k): v for k, v in fields.items()})


# A4 in points. Each paragraph is measured against the same font used to draw it.
WIDTH, HEIGHT, LEFT, RIGHT, TOP, BOTTOM = 595, 842, 54, 54, 779, 67
FONTS = {'F1': 'Helvetica', 'F2': 'Helvetica-Bold', 'F3': 'Courier'}
# Face, point size, baseline advance, space before, RGB fill.
STYLES = {'H1': ('F2', 27, 35, 0, '0.05 0.14 0.22'), 'H2': ('F2', 19, 25, 14, '0.04 0.26 0.32'),
          'H3': ('F2', 14, 20, 8, '0.05 0.14 0.22'), 'P': ('F1', 11, 16, 3, '0.08 0.12 0.16'),
          'Label': ('F2', 10, 14, 4, '0.08 0.12 0.16'), 'Hash': ('F3', 11, 16, 0, '0.08 0.12 0.16')}


def wrap(text, font, size):
    # Standard fonts cover WinAnsi. Preserve other code points as visible escapes
    # rather than dropping them or rendering a missing-glyph box.
    text = text.encode('cp1252', 'backslashreplace').decode('cp1252')
    widths = CORE_FONT_METRICS[FONTS[font]].character_widths
    budget = (WIDTH - LEFT - RIGHT) * 1000 / size
    space = widths.get(' ', 600)
    line, used = '', 0
    for word in text.split():
        advances = [widths.get(c, widths.get('default', 1000)) for c in word]
        total = sum(advances)
        if line and used + space + total > budget:
            yield line
            line, used = '', 0
        if total <= budget:
            used += (space if line else 0) + total
            line += (' ' if line else '') + word
        else:
            for c, advance in zip(word, advances):
                if used + advance > budget:
                    yield line
                    line, used = '', 0
                line += c
                used += advance
    if line:
        yield line


def draw(text, font, size, color, y):
    # Hex strings prevent report text from changing the content-stream syntax.
    literal = text.encode('cp1252').hex()
    return f'BT /{font} {size} Tf {color} rg 1 0 0 1 {LEFT} {y} Tm <{literal}> Tj ET\n'


def render(report):
    writer = PdfWriter()
    writer.pdf_header = '%PDF-1.7'
    writer.add_metadata({'/Title': TITLE, '/Creator': 'ScopeSight offline website report exporter'})
    indirect = writer._add_object  # pypdf has no high-level tagged-text layout API.
    fonts = obj(**{k: indirect(obj(Type=Name('/Font'), Subtype=Name('/Type1'), BaseFont=Name('/' + v),
                                    Encoding=Name('/WinAnsiEncoding'))) for k, v in FONTS.items()})
    parent_nums = Array()
    tree = indirect(obj(Type=Name('/StructTreeRoot'), ParentTree=indirect(obj(Nums=parent_nums))))
    children = Array()
    document = indirect(obj(Type=Name('/StructElem'), S=Name('/Document'), P=tree, K=children))
    tree.get_object()[Name('/K')] = Array([document])
    writer.root_object.update(obj(Lang=Text('en'), StructTreeRoot=tree, MarkInfo=obj(Marked=BooleanObject(True)),
                                  ViewerPreferences=obj(DisplayDocTitle=BooleanObject(True))))
    pages = []

    def new_page():
        require(len(pages) < MAX_PAGES, 'Report exceeds the 300-page limit.')
        page = writer.add_blank_page(width=WIDTH, height=HEIGHT)
        parents = Array()
        key = Number(len(pages))
        parent_nums.extend([key, parents])
        page.update(obj(Resources=obj(Font=fonts), StructParents=key, Tabs=Name('/S')))
        commands = []
        pages.append((page, commands))
        return page, parents, commands, TOP

    page, parents, commands, y = new_page()
    for style, text in sections(report):
        font, size, leading, gap, color = STYLES[style]
        if y - gap - (leading + 16 if style in ('H1', 'H2', 'H3', 'Label') else 0) < BOTTOM:
            page, parents, commands, y = new_page()
        y -= gap
        if style == 'H2':
            writer.add_outline_item(title=text, page_number=page, fit=Fit.fit_horizontally(y + size + 6))
        tag = style if style.startswith('H') and style != 'Hash' else 'P'
        start = True
        for line in wrap(text, font, size):
            if y < BOTTOM:
                if not start:
                    commands.append('EMC\n')
                page, parents, commands, y = new_page()
                start = True
            if start:
                mcid = Number(len(parents))
                elem = indirect(obj(Type=Name('/StructElem'), S=Name('/' + tag), P=document,
                                    Pg=page.indirect_reference, K=mcid))
                children.append(elem)
                parents.append(elem)
                commands.append(f'/{tag} <</MCID {mcid}>> BDC\n')
                start = False
            commands.append(draw(line, font, size, color, y))
            y -= leading
        if not start:
            commands.append('EMC\n')
    for index, (page, commands) in enumerate(pages, 1):
        footer = f'ScopeSight   |   {TITLE}   |   Page {index} of {len(pages)}'
        commands.extend(['/Artifact BMC\n0.7 G 0.5 w 54 49 m 541 49 l S\n',
                         draw(footer, 'F1', 9, '0.22 0.26 0.3', 32), 'EMC\n'])
        stream = DecodedStreamObject()
        stream.set_data(''.join(commands).encode('ascii'))
        page[Name('/Contents')] = indirect(stream.flate_encode())
    buf = io.BytesIO()
    writer.pdf_header = HEADER  # Emit the ownership comment after pypdf negotiates page versions.
    writer.write(buf)
    return buf.getvalue()


def plain(s):
    return not (getattr(s, 'st_file_attributes', 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT)


def check_directory(path):
    require(not str(path).startswith(('\\\\', '//')), 'Refusing network output path.')
    for p in (*reversed(path.parents), path):
        s = p.lstat()
        require(stat.S_ISDIR(s.st_mode) and plain(s), 'Refusing redirected directory.')
    return s


def existing(replace):
    try:
        s = OUTPUT.lstat()
    except FileNotFoundError:
        return None
    require(replace, 'Report exists. Use --replace to refresh an exporter-owned PDF.')
    require(stat.S_ISREG(s.st_mode) and plain(s) and s.st_nlink == 1, 'Refusing non-regular or linked output.')
    marker = (HEADER + '\n').encode('ascii')
    with OUTPUT.open('rb') as f:
        require(os.path.samestat(s, os.fstat(f.fileno())) and f.read(len(marker)) == marker,
                'Existing output does not belong to this exporter.')
    return s.st_dev, s.st_ino, s.st_size, s.st_mtime_ns


def publish(data, replace):
    folder = OUTPUT.parent
    check_directory(folder.parent)
    folder.mkdir(mode=0o700, exist_ok=True)
    parent = check_directory(folder)
    before = existing(replace)
    fd, name = tempfile.mkstemp(dir=folder, prefix='.website-review-', suffix='.tmp')
    tmp = Path(name)
    opened = os.fstat(fd)
    try:
        with os.fdopen(fd, 'wb') as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        require(os.path.samestat(parent, check_directory(folder)) and os.path.samestat(opened, tmp.lstat())
                and before == existing(replace), 'Output changed during export.')
        if before is not None:
            os.replace(tmp, OUTPUT)
        elif os.name == 'nt':
            os.rename(tmp, OUTPUT)  # Atomic create on Windows: fails if destination exists.
        else:
            os.link(tmp, OUTPUT)  # Same no-clobber guarantee on POSIX.
    finally:
        if os.path.samestat(parent, check_directory(folder)):
            try:
                if os.path.samestat(opened, tmp.lstat()):
                    tmp.unlink()
            except FileNotFoundError:
                pass


def main():
    parser = argparse.ArgumentParser(description='Export the local website review to reports/website-security-review.pdf.',
                                     allow_abbrev=False)
    parser.add_argument('--replace', action='store_true', help='Atomically replace an existing exporter-owned PDF.')
    args = parser.parse_args()
    try:
        check_directory(APP)
        publish(render(projection()), args.replace)
    except (ExportError, OSError, RecursionError, OverflowError) as exc:
        print(f'Export failed: {exc}', file=sys.stderr)
        return 1
    print('Wrote reports/website-security-review.pdf')
    return 0


if __name__ == '__main__':
    sys.exit(main())
