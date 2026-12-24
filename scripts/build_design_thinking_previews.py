#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build review-only Design Thinking course JSON previews from the approved consolidation."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from collections import OrderedDict
from pathlib import Path
from typing import Any


PROGRAMS = [
    {
        "section": "## 1. Mini Innovators — Design Thinking para Niños",
        "slug": "design-thinking-peques",
        "source_file": "design-thinking-peques.pdf",
        "audience": "kids",
        "age": "6 a 11 años",
        "audience_label": "Niños de 6 a 11 años.",
        "minutes": 90,
        "hours": 30,
        "requirements": [],
        "tools_label": "Materiales y recursos indicados",
        "notes": [
            "La edad comercial 6–11 años está confirmada por GōkuLab.",
            "La fuente original contiene diferencias editoriales entre su tabla de edades y las versiones; alinear el documento fuente antes de usarlo como nueva fuente maestra."
        ],
    },
    {
        "section": "## 2. Teen Innovators Lab — Design Thinking para Adolescentes",
        "slug": "design-thinking-adolecentes",
        "source_file": "design-thinking-adolecentes.pdf",
        "audience": "teens",
        "age": "12 a 17 años",
        "audience_label": "Adolescentes de 12 a 17 años.",
        "minutes": 90,
        "hours": 30,
        "requirements": [],
        "tools_label": "Herramientas indicadas",
        "notes": [
            "La fuente sugiere grupos de 12–14 y 15–17 años; la ficha consolida el rango 12–17.",
            "La disponibilidad de jurado externo o mentores invitados debe confirmarse antes de prometerla."
        ],
    },
    {
        "section": "## 3. Rediseña tu Camino — Design Thinking para Adultos",
        "slug": "design-thinking-adultos",
        "source_file": "design-thinking-adultos.pdf",
        "audience": "adults",
        "age": "18 años en adelante",
        "audience_label": "Adultos desde 18 años: profesionales, emprendedores y personas en transición.",
        "minutes": 150,
        "hours": 50,
        "requirements": [
            "Traer un reto personal o profesional real para trabajar durante el curso.",
            "Disposición a participar, compartir ideas y recibir feedback.",
            "No se requiere experiencia previa en diseño ni en innovación."
        ],
        "tools_label": "Herramientas indicadas",
        "notes": [
            "La estructura de 20 sesiones × 2.5 horas = 50 horas está aprobada por GōkuLab.",
            "La fuente original describía una versión Pro de 12 sesiones/30 horas; confirmar el alcance comercial ampliado antes de cotizar."
        ],
    },
    {
        "section": "## 4. Innovation Sprint — Design Thinking para Empresas",
        "slug": "design-thinking-empresas",
        "source_file": "design-thinking-empresas.pdf",
        "audience": "company",
        "age": None,
        "audience_label": "Equipos de innovación, producto, marketing, operaciones, recursos humanos, servicio al cliente y liderazgo.",
        "minutes": 180,
        "hours": 60,
        "requirements": [
            "Patrocinador directivo que defina el reto y participe en la demo final acordada.",
            "Acceso a clientes, usuarios o colaboradores para entrevistas y pruebas.",
            "Equipo con tiempo protegido durante las sesiones.",
            "No se requiere experiencia previa en Design Thinking."
        ],
        "tools_label": "Herramientas indicadas",
        "notes": [
            "La versión de 20 sesiones/60 horas corresponde a Transformación en el syllabus original.",
            "El alcance de varios retos, formación de facilitadores internos y coaching de implementación debe acordarse con cada empresa; el syllabus no distribuye esos componentes por sesión."
        ],
    },
]


def section_text(markdown: str, heading: str) -> str:
    start = markdown.find(heading)
    if start < 0:
        raise ValueError(f"No se encontró la sección {heading}")
    tail = markdown[start + len(heading):]
    match = re.search(r"^## ", tail, re.MULTILINE)
    return tail[:match.start()] if match else tail


def field_value(section: str, label: str) -> str:
    match = re.search(
        rf"^\*\*{re.escape(label)}:\*\*\s*(.+?)\s*$",
        section,
        re.MULTILINE,
    )
    if not match:
        raise ValueError(f"Falta el campo **{label}:**")
    return match.group(1).strip()


def parse_sessions(section: str) -> list[dict[str, Any]]:
    marker = "### Recorrido de 20 sesiones"
    start = section.find(marker)
    if start < 0:
        raise ValueError("No se encontró la tabla Recorrido de 20 sesiones")
    table_text = section[start + len(marker):]
    sessions: list[dict[str, Any]] = []
    for line in table_text.splitlines():
        line = line.strip()
        if not line.startswith("|"):
            if sessions and line.startswith("**"):
                break
            continue
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        if len(cells) < 4 or not cells[0].isdigit():
            continue
        sessions.append({
            "session": int(cells[0]),
            "phase": cells[1],
            "topic": cells[2],
            "deliverable": cells[3],
        })
    if len(sessions) != 20:
        raise ValueError(f"Se esperaban 20 sesiones; se encontraron {len(sessions)}")
    if [item["session"] for item in sessions] != list(range(1, 21)):
        raise ValueError("La numeración de sesiones no es continua del 1 al 20")
    return sessions


def parse_bullets_after(section: str, marker: str) -> list[str]:
    start = section.find(marker)
    if start < 0:
        return []
    tail = section[start + len(marker):]
    values: list[str] = []
    for line in tail.splitlines():
        stripped = line.strip()
        if stripped.startswith("- "):
            values.append(stripped[2:].strip())
        elif values and (not stripped or stripped.startswith("**") or stripped.startswith("##")):
            if not stripped:
                continue
            break
        elif values and stripped.startswith("|"):
            break
    return values


def parse_tools(section: str, label: str) -> list[str]:
    match = re.search(
        rf"^\*\*{re.escape(label)}:\*\*\s*(.+?)\s*$",
        section,
        re.MULTILINE,
    )
    if not match:
        return []
    return [item.strip().rstrip(".") for item in match.group(1).split(";") if item.strip()]


def build_modules(sessions: list[dict[str, Any]]) -> list[dict[str, Any]]:
    grouped: OrderedDict[str, list[str]] = OrderedDict()
    for item in sessions:
        grouped.setdefault(item["phase"], []).append(item["topic"])
    return [
        {
            "id": f"m{index}",
            "titulo": phase,
            "lecciones": len(topics),
            "temas": topics,
        }
        for index, (phase, topics) in enumerate(grouped.items(), start=1)
    ]


def build_preview(markdown: str, markdown_sha256: str, cfg: dict[str, Any]) -> dict[str, Any]:
    section = section_text(markdown, cfg["section"])
    name = re.sub(r"^\\d+\\.\\s*", "", cfg["section"].removeprefix("## ").strip())
    headline = field_value(section, "Titular")
    subtitle = field_value(section, "Subtítulo")
    description = field_value(section, "Descripción web propuesta")
    sessions = parse_sessions(section)
    learning = parse_bullets_after(section, "**Aprendizajes que sí respalda el syllabus**")
    tools = parse_tools(section, cfg["tools_label"])
    if not learning:
        raise ValueError(f"No se encontraron aprendizajes para {cfg['slug']}")

    duration = f"20 sesiones de {cfg['minutes']} minutos ({cfg['hours']} horas)"
    if cfg["minutes"] >= 60 and cfg["minutes"] % 60 == 0:
        duration = f"20 sesiones de {cfg['minutes'] // 60} horas ({cfg['hours']} horas)"
    if cfg["minutes"] == 150:
        duration = "20 sesiones de 2.5 horas (50 horas)"

    course = {
        "nombreCurso": name,
        "descripcionCorta": description.split(".")[0].strip() + ".",
        "contenidoWeb": {
            "titular": headline,
            "subtitulo": subtitle,
            "descripcion": description,
            "aprendizajes": learning,
            "paraQuien": cfg["audience_label"],
            "requisitos": cfg["requirements"],
            "diferenciadores": [],
        },
        "edad_dirigida": cfg["age"] or "",
        "nivel": "",
        "duracion": duration,
        "normalizacion_aprobada": {
            "rule_id": "design-thinking-family-20-sessions-v1",
            "status": "human_approved",
            "session_count": 20,
            "session_minutes": cfg["minutes"],
            "total_hours": cfg["hours"],
            "age_range": cfg["age"],
            "audience": cfg["audience"],
            "source_file": cfg["source_file"],
            "source_content_preserved": True,
        },
        "modalidad": ["Presencial", "Híbrido"] if cfg["audience"] == "company" else [],
        "valueProps": [],
        "modules": build_modules(sessions),
        "targetAudience": [cfg["audience"]],
        "audiencia_principal": cfg["audience"],
        "id": cfg["slug"],
        "slug": cfg["slug"],
        "idCurso": re.sub(r"[^A-Z0-9]", "", cfg["slug"].upper()),
        "imgKey": f"{cfg['slug']}.jpg",
        "imagen_key": f"{cfg['slug']}.jpg",
        "precio_desde": None,
        "publicable": False,
        "videoUrl": "",
        "is_express": False,
        "techs": [],
        "sessionPlan": {
            "status": "editorial_draft_review_required",
            "source": "docs/design-thinking/20-sesiones-consolidadas-borrador.md",
            "approvedStructure": {
                "sessionCount": 20,
                "minutesPerSession": cfg["minutes"],
                "totalHours": cfg["hours"],
                "ruleId": "design-thinking-family-20-sessions-v1",
            },
            "sessions": sessions,
        },
        "toolsAndMaterials": tools,
    }
    return {
        "schemaVersion": "gokulab.course-preview.v1",
        "status": "pending_human_review",
        "source": {
            "fileName": cfg["source_file"],
            "sourceDocument": "docs/design-thinking/20-sesiones-consolidadas-borrador.md",
            "consolidatedDocumentSha256": markdown_sha256,
            "generator": "design-thinking-markdown-preview-v1",
        },
        "course": course,
        "review": {
            "humanApprovalRequired": True,
            "missingOrIncompleteFields": [],
            "priceRequiresHumanDecision": True,
            "publicationAuthorized": False,
            "sourceSyllabusWasNotModified": True,
            "sessionPlanRequiresEditorialReview": True,
            "notes": cfg["notes"],
        },
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default="docs/design-thinking/20-sesiones-consolidadas-borrador.md")
    parser.add_argument("--output", default="artifacts/design-thinking")
    args = parser.parse_args()

    source_path = Path(args.source)
    markdown = source_path.read_text(encoding="utf-8")
    digest = hashlib.sha256(markdown.encode("utf-8")).hexdigest()
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)

    for cfg in PROGRAMS:
        document = build_preview(markdown, digest, cfg)
        destination = output / f"{cfg['slug']}.json"
        destination.write_text(
            json.dumps(document, ensure_ascii=False, indent=2, allow_nan=False) + "\n",
            encoding="utf-8",
        )
        print(f"Generated {destination}")

    print(f"Generated {len(PROGRAMS)} Design Thinking JSON previews.")


if __name__ == "__main__":
    main()
