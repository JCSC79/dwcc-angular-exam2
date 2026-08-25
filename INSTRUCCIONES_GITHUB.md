# 📤 INSTRUCCIONES PARA SUBIR A GITHUB

## ✅ Lo que se ha hecho:

- ✅ Repositorio Git configurado localmente
- ✅ 2 commits listos para subir
- ✅ `.gitignore` configurado (excluye node_modules, dist, etc.)
- ✅ Incluye:
  - Documentación (README, GUIA_RAPIDA, TEMARIO, etc.)
  - PDF del examen (Ex27Mayo.pdf)
  - ZIPs originales (PREGUNTA1-5.zip)
  - Soluciones completas (PREGUNTA1-5 con código comentado)
  - ProxectoEnBranco para ejercitar

---

## 📋 Pasos para subir a tu GitHub (JCSC79):

### 1. Crear el repositorio en GitHub

1. Ve a [github.com/new](https://github.com/new)
2. Rellena:
   - **Repository name:** `dwcc-angular-solutions` (o el nombre que prefieras)
   - **Description:** `Análisis completo de examen Angular con documentación y soluciones`
   - **Privacidad:** 🔒 **Private** (Privado)
   - Deja el resto por defecto
3. Click en **"Create repository"**

---

### 2. Conectar tu repositorio local a GitHub

Copia y pega estos comandos **en orden**:

```bash
cd /home/ad/dwcc

git remote add origin https://github.com/JCSC79/dwcc-angular-solutions.git
git branch -M main
git push -u origin main
```

> ⚠️ **IMPORTANTE:** GitHub te pedirá autenticación. Usa tu **Personal Access Token (PAT)** en lugar de contraseña:
> 
> 1. Ve a [github.com/settings/tokens](https://github.com/settings/tokens)
> 2. Click en **"Generate new token"** → **"Generate new token (classic)"**
> 3. Dale un nombre: `dwcc-upload`
> 4. Marca: `repo` (acceso completo a repos)
> 5. Click en **"Generate token"**
> 6. Copia el token (solo lo verás una vez)
> 7. Cuando git te pida contraseña, pega el token

---

### 3. Verificar que se subió correctamente

```bash
git log --oneline
# Deberías ver los 2 commits
```

Luego ve a tu repositorio en GitHub y verifica que todo está ahí.

---

## 📊 Estructura que se subirá:

```
dwcc-angular-solutions/
├── .gitignore                    ← Configuración de qué NO subir
├── README.md                     ← Descripción general
├── GUIA_RAPIDA.md               ← Resumen rápido
├── INDICE_GENERAL.md            ← Guía de estudio completa
├── ANALISIS_FINAL.md            ← Análisis exhaustivo
├── TEMARIO_EXAMEN_ANGULAR.md    ← Temario para prepararse
├── MAPEO_COMENTARIOS_ITEMS.md   ← Referencia cruzada de items
├── 00_INICIO_AQUI.txt           ← Bienvenida
├── Ex27Mayo.pdf                 ← PDF del examen
├── PREGUNTA1.zip                ← Original sin resolver
├── PREGUNTA2.zip                ← Original sin resolver
├── PREGUNTA3.zip                ← Original sin resolver
├── PREGUNTA4.zip                ← Original sin resolver
├── PREGUNTA5.zip                ← Original sin resolver
│
├── PREGUNTA1/                   ← Solución resuelta
│   ├── SOLUCION.md
│   ├── src/app/
│   │   ├── app.component.ts    (comentado con ✅ ITEM markers)
│   │   ├── app.component.html  (comentado con ✅ ITEM markers)
│   │   └── ...
│   └── package.json
│
├── PREGUNTA2/                   ← Solución resuelta
│   ├── SOLUCION.md
│   ├── src/app/
│   └── ...
│
└── (PREGUNTA3, PREGUNTA4, PREGUNTA5, ProxectoEnBranco)
```

---

## 💾 Lo que NO se subirá (gracias al .gitignore):

- `node_modules/` (demasiado pesado)
- `.angular/` (caché de build)
- `dist/` (archivos compilados)
- `*.log` (archivos de log)
- `.DS_Store` (archivos del SO)

---

## 🎯 Después de subir:

1. ✅ Verifica que esté en tu GitHub: `github.com/JCSC79/dwcc-angular-solutions`
2. ✅ Abre el README.md desde GitHub para ver si se ve bien
3. ✅ Comparte el enlace privado con quien necesites
4. ✅ Haz cambios locales y `git push` cuando hagas cambios

---

## 📝 Cambios futuros:

Si haces cambios locales y quieres subirlos:

```bash
cd /home/ad/dwcc
git add .
git commit -m "Descripción del cambio"
git push
```

---

## ❓ Troubleshooting:

### Error: "fatal: 'origin' does not appear to be a 'git' repository"

```bash
cd /home/ad/dwcc
git remote -v  # Verifica que esté configurado
```

### Error: "Permission denied (publickey)"

Asegúrate de:
1. Usar el **PAT (Personal Access Token)** en lugar de contraseña
2. Tener SSH key configurada en GitHub (alternativo)

### El repositorio está privado pero quiero hacerlo público:

En GitHub: Settings → General → "Danger Zone" → "Change repository visibility" → Public

---

## 📦 Tamaño esperado:

- Documentación: ~500 KB
- PDFs y ZIPs: ~600 KB
- Código fuente: ~400 KB
- **Total aproximado: ~1.5 MB**

---

## ✨ Resumen de comandos (copia y pega):

```bash
# 1. Entramos en la carpeta
cd /home/ad/dwcc

# 2. Conectamos a GitHub (reemplaza JCSC79/dwcc-angular-solutions con tu repo)
git remote add origin https://github.com/JCSC79/dwcc-angular-solutions.git

# 3. Renombramos la rama a main (si está en master)
git branch -M main

# 4. Subimos
git push -u origin main

# 5. Verificamos
git log --oneline
```

---

**¿Tienes dudas sobre los pasos? Pregunta antes de ejecutar los comandos.** 🚀

