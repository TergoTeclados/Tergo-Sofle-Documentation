#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "keymap-drawer",
#   "pyyaml",
# ]
# ///
"""Gera 1 arquivo SVG padronizado por camada a partir de static/img/misc/keymap_draw.yaml.

Uso:
    uv run scripts/generate_keymaps.py
    uv run scripts/generate_keymaps.py --list
    uv run scripts/generate_keymaps.py --only base-abnt2 ajustes-wireless
"""

from __future__ import annotations

import argparse
import io
import re
import sys
import unicodedata
from pathlib import Path

import yaml
from keymap_drawer.config import Config, DrawConfig
from keymap_drawer.draw import KeymapDrawer

REPO_ROOT = Path(__file__).resolve().parent.parent
KEYMAP_YAML = REPO_ROOT / "static" / "img" / "misc" / "keymap_draw.yaml"
CONFIG_YAML = REPO_ROOT / "static" / "img" / "misc" / "keymap_draw_config.yaml"
LOCAL_INFO_JSON = REPO_ROOT / "static" / "img" / "misc" / "sofle_info.json"
OUTPUT_DIR = REPO_ROOT / "static" / "img" / "keymaps"

# Mapeamento explícito: nome exato da camada no YAML -> slug do arquivo .svg
LAYER_SLUGS: dict[str, str] = {
    "Base (Padrão Internacional)": "base-ansi",
    "Base (Padrão ABNT2)": "base-abnt2",
    "Base (Modo Adepto)": "base-modo-adepto",
    "Símbolos e Navegação (Padrão Internacional)": "simbolos-ansi",
    "Símbolos e Navegação (Padrão ABNT2)": "simbolos-abnt2",
    "Ajustes (Com fio)": "ajustes-com-fio",
    "Ajustes (Sem fio / Wireless)": "ajustes-wireless",
    "Mídia": "midia",
    "Teclado Numérico": "numerico",
    "Simulador de Mouse (modo Adepto)": "mouse-modo-adepto",
    "Mouse (Trackpad / Touchpad)": "mouse-touchpad",
    "Exemplo Home Row Mod": "exemplo-home-row-mod",
    "Receptor - Ativar modo de gravação": "ativar-bootloader-receptor",
    "Desbloquear ZMK Studio (Forma 1)": "desbloquear-zmk-studio-forma-1",
    "Desbloquear ZMK Studio (Forma 2)": "desbloquear-zmk-studio-forma-2",
    "Alternar entre modos (camadas base)": "alternar-modos",
    "Camada base com botões de camada destacados": "teclas-camada-destacadas",
}


def slugify(text: str) -> str:
    normalized = unicodedata.normalize("NFKD", text)
    ascii_text = normalized.encode("ascii", "ignore").decode("ascii").lower()
    return re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-")


def normalize_svg(content: str) -> str:
    lines = [line.rstrip() for line in content.splitlines()]
    return "\n".join(lines).rstrip("\n") + "\n"


def load_config() -> Config:
    if CONFIG_YAML.exists():
        raw_cfg = yaml.safe_load(CONFIG_YAML.read_text(encoding="utf-8")) or {}
        return Config.model_validate(raw_cfg)
    return Config()


def resolve_layout(yaml_data: dict) -> dict:
    layout = dict(yaml_data.get("layout", {}))
    if LOCAL_INFO_JSON.exists():
        return {
            "qmk_info_json": LOCAL_INFO_JSON,
            "layout_name": layout.get("layout_name", "LAYOUT"),
        }
    return layout


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Gera SVGs individuais por camada usando keymap-drawer."
    )
    parser.add_argument(
        "--list",
        action="store_true",
        help="Lista as camadas encontradas e seus respectivos arquivos de saída.",
    )
    parser.add_argument(
        "--only",
        nargs="+",
        metavar="SLUG",
        help="Gera apenas os SVGs com os slugs informados (ex.: base-abnt2 midia).",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()

    yaml_data = yaml.safe_load(KEYMAP_YAML.read_text(encoding="utf-8")) or {}
    layers: dict = yaml_data.get("layers", {})
    if not layers:
        print(f"Nenhuma camada encontrada em {KEYMAP_YAML}", file=sys.stderr)
        return 1

    missing = [name for name in LAYER_SLUGS if name not in layers]
    if missing:
        print(
            "Aviso: camadas mapeadas em LAYER_SLUGS mas ausentes no YAML:\n  - "
            + "\n  - ".join(missing),
            file=sys.stderr,
        )

    plan: list[tuple[str, str]] = []
    seen_slugs: set[str] = set()
    for layer_name in layers:
        slug = LAYER_SLUGS.get(layer_name) or slugify(layer_name)
        if slug in seen_slugs:
            print(f"Erro: slug duplicado '{slug}' para camada '{layer_name}'", file=sys.stderr)
            return 1
        seen_slugs.add(slug)
        plan.append((layer_name, slug))

    if args.only:
        wanted = set(args.only)
        unknown = wanted - seen_slugs
        if unknown:
            print(
                f"Erro: slugs desconhecidos: {', '.join(sorted(unknown))}. "
                "Use --list para ver os disponíveis.",
                file=sys.stderr,
            )
            return 1
        plan = [(name, slug) for name, slug in plan if slug in wanted]

    if args.list:
        for layer_name, slug in plan:
            print(f"{slug:36s} <- {layer_name}")
        return 0

    config = load_config()
    if custom_cfg := yaml_data.get("draw_config"):
        config.draw_config = DrawConfig.model_validate(
            config.draw_config.model_dump() | custom_cfg
        )

    layout = resolve_layout(yaml_data)
    combos = yaml_data.get("combos", [])
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for layer_name, slug in plan:
        buffer = io.StringIO()
        drawer = KeymapDrawer(
            config=config,
            out=buffer,
            layers=layers,
            layout=layout,
            combos=combos,
        )
        drawer.print_board(draw_layers=[layer_name])
        out_path = OUTPUT_DIR / f"{slug}.svg"
        out_path.write_text(normalize_svg(buffer.getvalue()), encoding="utf-8")
        print(f"OK  {out_path.relative_to(REPO_ROOT)}  ({layer_name})")

    print(f"\nConcluído: {len(plan)} SVG(s) gerado(s) em {OUTPUT_DIR.relative_to(REPO_ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
