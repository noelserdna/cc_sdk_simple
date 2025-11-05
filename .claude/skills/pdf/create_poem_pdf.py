#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.enums import TA_CENTER, TA_LEFT

# Crear carpeta si no existe
poemas_dir = "poemas"
if not os.path.exists(poemas_dir):
    os.makedirs(poemas_dir)

# Ruta del PDF
pdf_path = os.path.join(poemas_dir, "poema_seguridad_informatica.pdf")

# Crear documento
doc = SimpleDocTemplate(pdf_path, pagesize=letter)

# Estilos
styles = getSampleStyleSheet()
title_style = ParagraphStyle(
    'CustomTitle',
    parent=styles['Heading1'],
    fontSize=24,
    textColor='#1a472a',
    spaceAfter=30,
    alignment=TA_CENTER,
    fontName='Helvetica-Bold'
)

subtitle_style = ParagraphStyle(
    'CustomSubtitle',
    parent=styles['Normal'],
    fontSize=12,
    textColor='#4a7c59',
    spaceAfter=20,
    alignment=TA_CENTER,
    fontName='Helvetica-Oblique'
)

poem_style = ParagraphStyle(
    'Poem',
    parent=styles['Normal'],
    fontSize=11,
    leading=18,
    spaceAfter=12,
    alignment=TA_LEFT,
    fontName='Helvetica'
)

# Contenido
story = []

# Titulo
title = Paragraph("Guardianes del Ciberespacio", title_style)
story.append(title)

# Subtitulo
subtitle = Paragraph("Un poema sobre seguridad informatica", subtitle_style)
story.append(subtitle)

story.append(Spacer(1, 0.3*inch))

# Poema con HTML
poema = """
<b>En la ciudad de bits y de algoritmos,</b><br/>
Donde fluyen datos como rios constantes,<br/>
Existen guardianes, expertos en protocolos,<br/>
Custodios silenciosos y vigilantes.<br/>
<br/>

<b>Firewalls que vigilan cada puerta,</b><br/>
Encriptacion que guarda el secreto,<br/>
Contra el asalto la red se despierta,<br/>
Con codigo fuerte, defensivo y perfecto.<br/>
<br/>

<b>Malware acecha en la oscuridad,</b><br/>
Phishing enganoso en cada mensaje,<br/>
Pero el analisis, con sabia verdad,<br/>
Detiene la amenaza en su pasaje.<br/>
<br/>

<b>Dos factores confirman identidad,</b><br/>
Autenticacion en cada conexion,<br/>
Porque la seguridad es realidad,<br/>
Base fundamental de la proteccion.<br/>
<br/>

<b>En la trinchera del ciberespacio,</b><br/>
Profesionales luchan sin descanso,<br/>
Cada ataque es un reto, un desafio espacioso,<br/>
Que enfrentan con coraje y pensar manso.<br/>
<br/>

<b>Actualizaciones, parches sin cesar,</b><br/>
Auditorias que todo revisan,<br/>
Vulnerabilidades que hay que evitar,<br/>
Defensas que nunca se agotan ni guisan.<br/>
<br/>

<b>Porque en la era de la informacion,</b><br/>
La seguridad no es solo proteccion,<br/>
Es libertad, es confianza, es racion,<br/>
Del derecho a navegar con discrecion.<br/>
<br/>

<b>Guardianes del codigo, heroes sin capa,</b><br/>
Que luchan en el campo digital,<br/>
Que hacen que la red sea segura y entrapa,<br/>
Un bastion de verdad y moralidad.<br/>
<br/>

<i>En honor a los profesionales de la seguridad informatica</i>
"""

story.append(Paragraph(poema, poem_style))

story.append(Spacer(1, 0.3*inch))

# Footer
footer = Paragraph("<i>PDF generado automaticamente | Seguridad Informatica</i>", subtitle_style)
story.append(footer)

# Construir PDF
doc.build(story)

print("PDF creado exitosamente: " + pdf_path)
print("Ubicacion: " + os.path.abspath(pdf_path))
