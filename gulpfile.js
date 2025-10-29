import gulp from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import autoprefixer from 'autoprefixer';
import postcss from 'gulp-postcss';
import sourcemaps from 'gulp-sourcemaps';
import cssnano from 'cssnano';
import concat from 'gulp-concat';
import terser from 'gulp-terser-js';
import rename from 'gulp-rename';
import imagemin from 'gulp-imagemin';
import notify from 'gulp-notify';
import cache from 'gulp-cache';
import clean from 'gulp-clean';
import webp from 'gulp-webp';


const { src, dest, watch, series, parallel } = gulp;
const sass = gulpSass(dartSass);

const paths = {
  scss: 'src/scss/**/*.scss',
  js: 'src/js/**/*.js',
  imagenes: 'src/img/**/*.{png,jpg,jpeg,svg,gif}'
};

// 🧹 Limpiar carpeta dist
export function limpiar() {
  return src('dist', { allowEmpty: true, read: false })
    .pipe(clean());
}

// 🎨 Compilar SCSS → CSS
export function css() {
  return src(paths.scss)
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([autoprefixer(), cssnano()]))
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(dest('dist/css'))
    .pipe(notify({ message: '✅ CSS compilado y minificado', onLast: true }));
}

// ⚙️ Procesar JavaScript
export function javascript() {
  return src(paths.js)
    .pipe(sourcemaps.init())
    .pipe(concat('app.min.js'))
    .pipe(terser())
    .pipe(sourcemaps.write('.'))
    .pipe(dest('dist/js'))
    .pipe(notify({ message: '✅ JS concatenado y minificado', onLast: true }));
}

// 🖼️ Optimizar imágenes
export function imagenes() {
  return src(paths.imagenes)
    .pipe(cache(imagemin({ optimizationLevel: 3 })))
    .pipe(dest('dist/img'))
    .pipe(notify({ message: '✅ Imágenes optimizadas', onLast: true }));
}

// 🌐 Generar versión WebP
export function versionWebp() {
  return src(paths.imagenes)
    .pipe(webp())
    .pipe(dest('dist/img'))
    .pipe(notify({ message: '✅ Versión WebP generada', onLast: true }));
}

// 👀 Vigilar cambios
export function watcher() {
  watch(paths.scss, css);
  watch(paths.js, javascript);
  watch(paths.imagenes, series(imagenes, versionWebp));
}

// 🧱 Build (compilación completa)
export const build = series(
  limpiar,
  parallel(css, javascript, imagenes, versionWebp)
);

// 🚀 Default (modo desarrollo)
export default series(build, watcher);
