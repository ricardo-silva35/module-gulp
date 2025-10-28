const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const obfuscate = require('gulp-obfuscate');
const imagemin = require('gulp-imagemin');

function images_compressed_gulp() {
   return gulp.src('./source/images/**/*.{jpg,png,gif,svg}, { encoding: false }')
      .pipe(imagemin())
      .pipe(gulp.dest('./build/images'))
}

function javascript_compressed_files() {
   return gulp.src('./source/uglify-scripts/*.js')

      .pipe(uglify())
      .pipe(obfuscate())
      .pipe(gulp.dest('./build/compressed-scripts'))
}

function sass_complier_file() {
   return gulp.src('./source/all-styles-sass/*.scss')

      .pipe(sourcemaps.init())
      .pipe(sass({
         style: 'compressed'
      }))

      .pipe(sourcemaps.write('./maps-css'))
      .pipe(gulp.dest('./build/all-styles-css'));
}

function main_function(callback_main) {
   setTimeout(function (params) {

      console.log("Hi Gulp Again!");
      callback_main();
   }, 3000);
}

function saying_hi(callback_main) {
   setTimeout(function (params) {
      console.log("Saying Hi Gulp!");
      // private_funciton();
      callback_main();
   }, 4000)
}

function private_funciton(callback_main) {
   console.log("Gooby Gulp See You Later!");
   callback_main();
}

exports.default = gulp.series(main_function, saying_hi, private_funciton);
// exports.default = gulp.parallel(main_function, saying_hi,private_funciton);

exports.saying_hi = saying_hi;
exports.sass = sass_complier_file;

exports.watch = function() {
   gulp.watch('./source/all-styles-sass/*.scss', {ignoredInitial: false}, gulp.series(sass_complier_file));
}

exports.javascript = javascript_compressed_files;
exports.images = images_compressed_gulp;