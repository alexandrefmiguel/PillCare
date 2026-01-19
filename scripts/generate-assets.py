#!/usr/bin/env python3
"""
Script para gerar assets do app PillCare com tema de pílulas/medicamentos.
Requer: pip install Pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os
import sys

# Cores do tema (ajuste conforme necessário)
PRIMARY_COLOR = "#1565C0"  # Azul do app
BACKGROUND_COLOR = "#E6F4FE"  # Azul claro do Android
WHITE = "#FFFFFF"
BLACK = "#000000"

def create_pill_icon(size, background_color=WHITE):
    """Cria um ícone de pílula"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Desenha uma pílula (cápsula)
    # A pílula ocupa 70% do tamanho, centralizada
    margin = size * 0.15
    pill_width = size * 0.7
    pill_height = size * 0.4
    
    x1 = (size - pill_width) / 2
    y1 = (size - pill_height) / 2
    x2 = x1 + pill_width
    y2 = y1 + pill_height
    
    # Corpo retangular da pílula
    draw.rounded_rectangle(
        [x1, y1, x2, y2],
        radius=pill_height / 2,
        fill=PRIMARY_COLOR
    )
    
    # Linha divisória no meio (opcional, para parecer mais realista)
    line_y = size / 2
    draw.line(
        [(x1 + pill_width * 0.3, line_y), (x2 - pill_width * 0.3, line_y)],
        fill=WHITE,
        width=int(size * 0.02)
    )
    
    return img

def create_icon_1024():
    """Cria o ícone principal 1024x1024"""
    print("Gerando icon.png (1024x1024)...")
    icon = create_pill_icon(1024, WHITE)
    icon.save('assets/images/icon.png', 'PNG')
    print("✓ icon.png criado")

def create_android_foreground():
    """Cria o foreground do Android adaptive icon (1024x1024)"""
    print("Gerando android-icon-foreground.png (1024x1024)...")
    # O foreground deve ter safe area (margem de 25% em cada lado)
    size = 1024
    safe_area = int(size * 0.25)
    
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Pílula dentro da safe area
    pill_width = size * 0.5
    pill_height = size * 0.3
    
    x1 = (size - pill_width) / 2
    y1 = (size - pill_height) / 2
    x2 = x1 + pill_width
    y2 = y1 + pill_height
    
    draw.rounded_rectangle(
        [x1, y1, x2, y2],
        radius=pill_height / 2,
        fill=PRIMARY_COLOR
    )
    
    # Linha divisória
    line_y = size / 2
    draw.line(
        [(x1 + pill_width * 0.3, line_y), (x2 - pill_width * 0.3, line_y)],
        fill=WHITE,
        width=int(size * 0.015)
    )
    
    img.save('assets/images/android-icon-foreground.png', 'PNG')
    print("✓ android-icon-foreground.png criado")

def create_android_background():
    """Cria o background do Android adaptive icon (1024x1024)"""
    print("Gerando android-icon-background.png (1024x1024)...")
    img = Image.new('RGB', (1024, 1024), BACKGROUND_COLOR)
    img.save('assets/images/android-icon-background.png', 'PNG')
    print("✓ android-icon-background.png criado")

def create_android_monochrome():
    """Cria o ícone monochrome do Android (1024x1024)"""
    print("Gerando android-icon-monochrome.png (1024x1024)...")
    size = 1024
    safe_area = int(size * 0.25)
    
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Pílula em preto/branco
    pill_width = size * 0.5
    pill_height = size * 0.3
    
    x1 = (size - pill_width) / 2
    y1 = (size - pill_height) / 2
    x2 = x1 + pill_width
    y2 = y1 + pill_height
    
    draw.rounded_rectangle(
        [x1, y1, x2, y2],
        radius=pill_height / 2,
        fill=BLACK
    )
    
    # Linha divisória
    line_y = size / 2
    draw.line(
        [(x1 + pill_width * 0.3, line_y), (x2 - pill_width * 0.3, line_y)],
        fill=WHITE,
        width=int(size * 0.015)
    )
    
    img.save('assets/images/android-icon-monochrome.png', 'PNG')
    print("✓ android-icon-monochrome.png criado")

def create_splash_icon():
    """Cria o ícone da splash screen (recomendado: 200x200 ou maior)"""
    print("Gerando splash-icon.png (400x400)...")
    icon = create_pill_icon(400, WHITE)
    icon.save('assets/images/splash-icon.png', 'PNG')
    print("✓ splash-icon.png criado")

def create_favicon():
    """Cria o favicon (32x32 ou 64x64)"""
    print("Gerando favicon.png (64x64)...")
    icon = create_pill_icon(64, WHITE)
    icon.save('assets/images/favicon.png', 'PNG')
    print("✓ favicon.png criado")

def main():
    """Função principal"""
    # Verifica se a pasta existe
    assets_dir = 'assets/images'
    if not os.path.exists(assets_dir):
        print(f"Erro: Pasta {assets_dir} não encontrada!")
        sys.exit(1)
    
    print("=" * 50)
    print("Gerando assets do PillCare")
    print("=" * 50)
    print()
    
    try:
        create_icon_1024()
        create_android_foreground()
        create_android_background()
        create_android_monochrome()
        create_splash_icon()
        create_favicon()
        
        print()
        print("=" * 50)
        print("✓ Todos os assets foram gerados com sucesso!")
        print("=" * 50)
        print()
        print("Próximos passos:")
        print("1. Revise os assets gerados em assets/images/")
        print("2. Se necessário, ajuste as cores no script e execute novamente")
        print("3. Para personalizar mais, use ferramentas como:")
        print("   - Figma (https://figma.com)")
        print("   - Canva (https://canva.com)")
        print("   - IconKitchen (https://icon.kitchen)")
        print()
        
    except ImportError:
        print("Erro: Biblioteca Pillow não encontrada!")
        print("Instale com: pip install Pillow")
        sys.exit(1)
    except Exception as e:
        print(f"Erro ao gerar assets: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
