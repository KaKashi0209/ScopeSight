"""Offline, fixed-input structural snapshot. Run with the project venv; no arguments."""

import hashlib
import io
import json
import logging
import os
from pathlib import Path
import stat
import sys
import tempfile
import warnings

from pypdf import PdfReader
from pypdf.errors import PdfReadError
from pypdf.generic import (
    ArrayObject, ByteStringObject, DictionaryObject, NameObject, NumberObject,
    StreamObject, TextStringObject,
)


APP = Path(__file__).absolute().parents[1]  # Keep link components visible to lstat.
SOURCE = APP.parent / 'osint' / 'raw' / 'nse_clarification.pdf'
OUTPUT = APP / 'evidence' / 'saved-pdf.json'
MAX_BYTES = 8 * 1024 * 1024
MAX_NODES = 4096
FLAGS = ('catalog_open_action', 'catalog_aa', 'document_javascript_entries',
         'embedded_files_entries', 'acroform', 'info_fields_exist')


class Incomplete(ValueError):
    pass


def require(condition):
    if not condition:
        raise Incomplete()


def directory(path):
    # Never resolve and then trust a redirected path. Check every component,
    # including Windows junctions, not just the immediate parent.
    require(not str(path).startswith(('\\\\', '//')))
    for part in (*reversed(path.parents), path):
        s = part.lstat()
        require(stat.S_ISDIR(s.st_mode) and not reparse(s))
    return s


def reparse(s):
    return bool(getattr(s, 'st_file_attributes', 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT)


def regular(s):
    require(stat.S_ISREG(s.st_mode) and not reparse(s) and s.st_nlink == 1)
    return s.st_dev, s.st_ino, s.st_size, s.st_mtime_ns


def read_source():
    directory(SOURCE.parent)
    before = regular(SOURCE.lstat())
    require(before[2] <= MAX_BYTES)
    flags = os.O_RDONLY | getattr(os, 'O_BINARY', 0) | getattr(os, 'O_NOFOLLOW', 0)
    with os.fdopen(os.open(SOURCE, flags | getattr(os, 'O_NONBLOCK', 0)), 'rb') as f:
        require(regular(os.fstat(f.fileno())) == before)
        data = f.read(before[2] + 1)
        require(len(data) == before[2] and regular(os.fstat(f.fileno())) == before)
        directory(SOURCE.parent)
        require(regular(SOURCE.lstat()) == before)
    return data


def publish(report):
    folder = OUTPUT.parent
    directory(folder.parent)
    folder.mkdir(mode=0o700, exist_ok=True)
    parent = directory(folder)

    def check_target():
        require(os.path.samestat(parent, directory(folder)))
        try:
            current = OUTPUT.lstat()
        except FileNotFoundError:
            return
        regular(current)  # Refuse links, reparse points and non-files, even on overwrite.

    check_target()
    fd, name = tempfile.mkstemp(dir=folder, prefix='.saved-pdf-', suffix='.tmp')
    temp = Path(name)
    try:
        with os.fdopen(fd, 'wb') as f:
            opened = os.fstat(f.fileno())
            require(os.path.samestat(opened, temp.lstat()))
            f.write((json.dumps(report, indent=2, allow_nan=False) + '\n').encode('ascii'))
            f.flush()
            os.fsync(f.fileno())
            expected = regular(os.fstat(f.fileno()))
        check_target()
        require(regular(temp.lstat()) == expected)
        os.replace(temp, OUTPUT)  # Same-directory atomic publication, never truncate in place.
    finally:
        if os.path.samestat(parent, directory(folder)):
            try:
                if os.path.samestat(opened, temp.lstat()):
                    temp.unlink()
            except FileNotFoundError:
                pass


def dictionary(obj):
    require(isinstance(obj, DictionaryObject) and not isinstance(obj, StreamObject))
    return obj


def tree(root, children):
    """Walk bounded dictionaries; reject cycles, shared nodes and excessive fan-out."""
    seen = set()
    stack = [root]
    while stack:
        node = dictionary(stack.pop().get_object())
        require(id(node) not in seen and len(seen) < MAX_NODES)
        seen.add(id(node))
        yield node
        if children in node:
            kids = node[children]
            require(isinstance(kids, ArrayObject) and len(seen) + len(stack) + len(kids) <= MAX_NODES)
            stack.extend(kids)


def page_count(catalog):
    root = dictionary(catalog['/Pages'])
    require(root['/Type'] == '/Pages')
    declared = root['/Count']
    require(isinstance(declared, NumberObject) and 0 <= declared <= MAX_NODES)
    count = 0
    for node in tree(root, '/Kids'):
        if node['/Type'] == '/Page':
            require('/Kids' not in node)
            count += 1
        else:
            require(node['/Type'] == '/Pages' and '/Kids' in node)
    require(count == declared)
    return count


def has_entries(catalog, category):
    if '/Names' not in catalog:
        return False
    names = dictionary(catalog['/Names'])
    if category not in names:
        return False
    for node in tree(names[category], '/Kids'):
        require(('/Kids' in node) != ('/Names' in node))
        if '/Names' in node:
            pairs = node['/Names']
            require(isinstance(pairs, ArrayObject) and len(pairs) % 2 == 0)
            if pairs:
                # Existence of one named entry suffices. Never follow its value.
                require(isinstance(pairs[0], (TextStringObject, ByteStringObject)))
                return True
    return False


def observed(probe):
    try:
        return probe()
    except Exception:  # Malformed, encrypted, unsupported or over budget. Never serialize exceptions.
        return None


class RejectParserWarning(logging.Handler):
    def emit(self, record):
        # Parser diagnostics may include object strings. Do not format or emit them.
        raise Incomplete()


def inspect(data, report):
    report['sha256'] = hashlib.sha256(data).hexdigest()
    report['pdf_magic'] = data.startswith(b'%PDF-')
    if not report['pdf_magic']:
        return
    try:
        reader = PdfReader(io.BytesIO(data), strict=True, root_object_recovery_limit=0,
                           xref_stream_maximum_entries=65536, xref_rebuild_maximum_entries=65536)
    except PdfReadError:
        report['parser_opened'] = False
        return
    report['parser_opened'] = True
    report['encrypted'] = reader.is_encrypted
    trailer = reader.trailer
    report['info_fields_exist'] = observed(lambda: '/Info' in trailer and bool(dictionary(trailer['/Info'])))
    catalog = dictionary(trailer['/Root'])  # No catalog search/recovery, action evaluation or rendering.
    require(isinstance(catalog['/Type'], NameObject) and catalog['/Type'] == '/Catalog')
    for field, key in [('catalog_open_action', '/OpenAction'), ('catalog_aa', '/AA'), ('acroform', '/AcroForm')]:
        report[field] = key in catalog  # Key presence only; do not follow these references.
    report['document_javascript_entries'] = observed(lambda: has_entries(catalog, '/JavaScript'))
    report['embedded_files_entries'] = observed(lambda: has_entries(catalog, '/EmbeddedFiles'))
    report['page_count'] = observed(lambda: page_count(catalog))
    if all(report[k] is not None for k in (*FLAGS, 'page_count')):
        report['status'] = 'complete'


def main():
    if len(sys.argv) != 1:
        print('This command takes no arguments.', file=sys.stderr)
        return 2
    report = {
        'schema_version': 1,
        'scope': 'Saved NSE public filing only. Observations apply only to the bytes with the stated SHA-256. No website-document, malware, redaction or digital-signature assessment.',
        'filing_context': 'Local recon note R1 dates the NSE clarification to 2026-11-02. This is a filing reference, not a date verified from the saved bytes.',
        'status': 'unavailable',
        **dict.fromkeys(('sha256', 'pdf_magic', 'parser_opened', 'encrypted', 'page_count', *FLAGS)),
    }
    try:
        data = read_source()
    except (OSError, Incomplete):
        pass  # Publish a fresh unavailable report rather than retaining old observations.
    else:
        report['status'] = 'incomplete'
        logger = logging.getLogger('pypdf')
        logger.propagate = False
        logger.addHandler(RejectParserWarning(logging.WARNING))
        with warnings.catch_warnings():
            warnings.simplefilter('error')
            observed(lambda: inspect(data, report))
    try:
        publish(report)
    except Exception:
        print('Output not updated; do not use a prior report as current.', file=sys.stderr)
        return 1
    print(report['status'])
    return 0 if report['status'] == 'complete' else 1


if __name__ == '__main__':
    sys.exit(main())
