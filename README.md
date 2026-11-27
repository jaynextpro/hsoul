# Portafolio de Heissel Medina (hsoul Creative Lab)

Sitio estático (HTML, CSS y JS, sin build ni servidor de aplicaciones).
Dirección: **https://hsoul.ink/**

```
index.html     la página (todas las secciones van después de #: #proyectos, #proyecto/key…)
assets/        css/, js/ (site.js + en.js), fonts/, img/
robots.txt     y sitemap.xml para buscadores
deploy/        el bloque de nginx (nginx-portafolio.conf)
```

Vista previa local: `python3 -m http.server` en esta carpeta → http://localhost:8000

### Rutas

`#inicio`, `#sobre-mi`, `#servicios`, `#servicios/2`, `#proyectos`, `#proyecto/crepabell`,
`#proyecto/publicidad`, `#proceso`, `#contacto`. Los enlaces viejos con barra (`#/proyecto/key`)
siguen funcionando: el sitio los corrige solo.

### Idioma (ESP / ENG) y modo oscuro

- El español está escrito en `index.html` y en `assets/js/site.js`. El inglés está en
  `assets/js/en.js`: cada frase en español es la clave de su traducción.
  Si cambias un texto en español, cambia también su clave en `en.js`; si no, esa frase
  se queda en español cuando el sitio está en inglés.
- El modo oscuro está al final de `assets/css/site.css` (bloque `html[data-theme="dark"]`).
- Las dos elecciones se guardan en el navegador de cada visitante. Por defecto: español y modo claro.

## Publicar en el servidor (AWS Ubuntu + nginx)

Mismo servidor y mismo dominio que la invitación de boda. El proyecto ya está clonado en
`/var/www/hsoul-ink/hsoul` (se actualiza con `git pull` ahí mismo). El portafolio va en la raíz
de hsoul.ink y la invitación sigue en `/live-projects/letters/…`, sin tocarse.

```
/var/www/hsoul-ink/
├── hsoul/                 ← portafolio: index.html, assets/, robots.txt, sitemap.xml
└── live-projects/letters/invitacion-boda-isaias-y-nicole/
```

### 1. nginx (una sola vez)

```bash
scp deploy/nginx-portafolio.conf ubuntu@hsoul.ink:/tmp/
ssh ubuntu@hsoul.ink 'sudo mv /tmp/nginx-portafolio.conf /etc/nginx/snippets/portafolio.conf'
```

En el `server { }` de hsoul.ink (el mismo donde ya está `include snippets/invitacion-boda.conf;`,
el que tiene `listen 443 ssl`), agrega:

```nginx
    include snippets/portafolio.conf;
```

Si ese bloque ya tiene un `location / { … }`, bórralo: solo puede haber uno.
Para verlo: `grep -n "location /" /etc/nginx/sites-available/*`

Probar y aplicar (con la prueba primero, un error nunca tumba el sitio):

```bash
sudo nginx -t && sudo systemctl reload nginx
```

HTTPS ya está: el certificado de hsoul.ink es el mismo de la invitación.

### 2. Comprobar

```bash
curl -I https://hsoul.ink/                                   # 200, text/html
curl -I https://hsoul.ink/assets/img/marca/social-share.jpg  # 200
curl -I https://hsoul.ink/.git/HEAD                          # 403
curl -I https://hsoul.ink/live-projects/letters/invitacion-boda-isaias-y-nicole/   # 200, la invitación sigue igual
```

Luego abre https://hsoul.ink en el celular y pega el enlace en
developers.facebook.com/tools/debug para ver la vista previa al compartir.

### Si algo falla

| síntoma | causa / arreglo |
|---|---|
| 404 en la raíz | `index.html` no está en `/var/www/hsoul-ink/hsoul/`, o el `include` está en otro `server { }` |
| `nginx -t` dice "duplicate location /" | el bloque ya tenía `location /`: bórralo |
| 403 | permisos: `sudo chmod -R a+rX /var/www/hsoul-ink/hsoul` |
| se ve una versión vieja | las imágenes se guardan un día en el navegador: recarga forzada |
| la invitación dejó de verse | el `include` de la invitación debe seguir en el mismo `server { }` |
