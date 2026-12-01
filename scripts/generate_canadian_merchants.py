#!/usr/bin/env python3
"""Regenerate the reviewed NSI rows in the offline merchant catalog."""
import argparse
import csv
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'scripts/merchant-data'
OUTPUT = ROOT / 'apps/financial-reset/merchant-rules.js'
BEGIN = '// BEGIN generated Canadian NSI rows\n'
END = '// END generated Canadian NSI rows'


def verify_sources(rows, source_root):
    lock = json.loads((DATA / 'nsi-sources.json').read_text(encoding='utf-8'))
    paths = {row['source'] for row in rows}
    if paths != set(lock['blobs']):
        raise ValueError('Pinned source paths differ from the selection.')
    for path in paths:
        raw = (source_root / 'data/brands' / (path + '.json')).read_bytes()
        digest = hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest()
        if digest != lock['blobs'][path]:
            raise ValueError(f'{path} differs from NSI commit {lock["commit"]}')
        items = {i['id']: i for i in json.loads(raw)['items'] if 'id' in i}
        for row in (r for r in rows if r['source'] == path):
            item = items[row['id']]
            tags = item['tags']
            regions = item['locationSet']['include']
            if not any(isinstance(c, str) and re.match(r'^ca(?:$|[-.])', c) for c in regions):
                raise ValueError(f'{row["id"]} lacks explicit Canadian coverage')
            if row['name'] not in (tags.get('name'), item['displayName']):
                raise ValueError(f'{row["id"]} source name changed')
            if row['wikidata'] != tags.get('brand:wikidata', ''):
                raise ValueError(f'{row["id"]} Wikidata ID changed')


def render(rows):
    ids = set()
    lines = []
    for row in sorted(rows, key=lambda row: (row['source'], row['id'])):
        if row['id'] in ids or not re.fullmatch(r'[a-z0-9_-]+', row['id']):
            raise ValueError(f'Invalid or duplicate NSI ID: {row["id"]}')
        ids.add(row['id'])
        aliases = row['aliases'].split('|')
        if not all(a.strip() == a and a for a in aliases):
            raise ValueError(f'Empty or padded alias in {row["id"]}')
        rule = dict(name=row['name'], aliases=aliases, category=row['category'],
                    nsi=row['id'], wikidata=row['wikidata'], source='data/brands/' + row['source'] + '.json')
        if row['numbered_aliases']:
            rule['numberedAliases'] = row['numbered_aliases'].split('|')
        lines.append(' ' + json.dumps(rule, ensure_ascii=False) + ',')
    return '\n'.join(lines) + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail on stale output without writing')
    parser.add_argument('--verify-source', type=Path, metavar='NSI', help='verify the local upstream snapshot')
    args = parser.parse_args()
    with (DATA / 'ca-nsi.tsv').open(encoding='utf-8', newline='') as src:
        rows = list(csv.DictReader(src, delimiter='\t'))
    if args.verify_source:
        verify_sources(rows, args.verify_source)
    previous = OUTPUT.read_text(encoding='utf-8')
    if previous.count(BEGIN) != 1 or previous.count(END) != 1:
        raise ValueError('Missing or repeated generated section')
    result = previous.split(BEGIN)[0] + BEGIN + render(rows) + END + previous.split(END)[1]
    if result != previous:
        if args.check:
            raise SystemExit('Stale merchant catalog. Run scripts/generate_canadian_merchants.py')
        OUTPUT.write_text(result, encoding='utf-8')
    print(f'Validated {len(rows)} Canadian NSI rows.')


if __name__ == '__main__':
    main()
