import re

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'r', encoding='utf-8') as f:
    code = f.read()

pattern = r'const endpaperGeometry = createRoundedPlaneGeometry\('
replacement = """const backCoverSurfaceGeometry = coverSurfaceGeometry.clone();
      const backCoverUvs = backCoverSurfaceGeometry.attributes.uv.array;
      for (let i = 0; i < backCoverUvs.length; i += 2) {
        backCoverUvs[i] = 1.0 - backCoverUvs[i];
      }
      
      const endpaperGeometry = createRoundedPlaneGeometry("""

code = re.sub(pattern, replacement, code)

code = code.replace(
    'const backPlane = createMesh(\n        coverSurfaceGeometry,\n        backArt,',
    'const backPlane = createMesh(\n        backCoverSurfaceGeometry,\n        backArt,'
)

code = code.replace(
    'const backFoilPlane = createMesh(\n        coverSurfaceGeometry,\n        backFoilArt,',
    'const backFoilPlane = createMesh(\n        backCoverSurfaceGeometry,\n        backFoilArt,'
)

with open('d:/My Portfolio/My_portfoilio/src/components/ShelfLogic.js', 'w', encoding='utf-8') as f:
    f.write(code)
