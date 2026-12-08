#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
build_dir=$(mktemp -d)
trap 'rm -rf "$build_dir"' EXIT

if [[ "${1:-}" == --capitolo-6 ]]; then
  name='6 - Sicurezza e benessere'
  printf 'Compilo %s.typ\n' "$name"
  typst compile --root . "src/$name.typ" "$build_dir/$name.pdf"
  test -s "$build_dir/$name.pdf"
  mkdir -p tmp/anteprime
  cp "$build_dir/$name.pdf" tmp/anteprime/
  printf 'Anteprima locale: tmp/anteprime/%s.pdf\n' "$name"
  exit
fi

# Pubblica soltanto i cinque capitoli numerati; gli originali restano archiviati.
sources=(src/[1-5]\ -\ *.typ)
if [[ "${#sources[@]}" -ne 5 ]]; then
  printf 'Sono attesi cinque capitoli numerati in src/.\n' >&2
  exit 1
fi

count=0
for source in "${sources[@]}"; do
  [[ -f "$source" ]] || continue
  name=${source##*/}
  output=${name%.typ}.pdf
  printf 'Compilo %s\n' "$name"
  typst compile --root . "$source" "$build_dir/$output"
  test -s "$build_dir/$output"
  count=$((count + 1))
done

if [[ "$count" -eq 0 ]]; then
  printf 'Nessun sorgente Typst trovato in src/.\n' >&2
  exit 1
fi

python3 scripts/build_index.py "$build_dir"
touch "$build_dir/.nojekyll"
mkdir -p dist
# Aggiorna gli output solo dopo che tutti i PDF sono stati compilati.
# Rimuove anche PDF obsoleti e copie alias lasciati dalle build precedenti.
for old_pdf in dist/*.pdf; do
  [[ -f "$old_pdf" ]] || continue
  rm -- "$old_pdf"
done
cp "$build_dir/"*.pdf "$build_dir/index.html" "$build_dir/.nojekyll" dist/
printf 'Compilati %s PDF in dist/.\n' "$count"
