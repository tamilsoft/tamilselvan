<?php
/**
 * optimize-images.php — writes a .webp next to every JPG/PNG under images/.
 *
 * The originals stay untouched. To keep the upload small, move each original out
 * of the project once its .webp exists: build.php falls back to the .webp.
 * Keep 222.jpg and portfolio/karnataka-eprocurement.jpg (social share previews).
 * build.php then points every <img src> at the .webp when one exists and is
 * smaller, so pages ship far fewer bytes with no markup changes by hand.
 *
 * Needs GD, which XAMPP ships but leaves disabled, so pass it on the command:
 *     C:\xampp\php\php.exe -d extension=gd php-src\optimize-images.php
 *
 * Re-running only converts files whose .webp is missing or older.
 */

declare(strict_types=1);

if (!function_exists('imagewebp')) {
    fwrite(STDERR, "GD with WebP is required. Run with: php -d extension=gd php-src/optimize-images.php\n");
    exit(1);
}

const MAX_WIDTH = 2000;   // nothing on the site renders wider than this
const QUALITY   = 80;

$root  = dirname(__DIR__) . '/images';
$saved = 0;
$count = 0;

$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
foreach ($it as $file) {
    $path = $file->getPathname();
    if (!preg_match('/\.(jpe?g|png)$/i', $path)) {
        continue;
    }
    $out = preg_replace('/\.(jpe?g|png)$/i', '.webp', $path);
    if (is_file($out) && filemtime($out) >= filemtime($path)) {
        continue;
    }

    $img = preg_match('/\.png$/i', $path) ? @imagecreatefrompng($path) : @imagecreatefromjpeg($path);
    if (!$img) {
        fwrite(STDERR, "skip (unreadable): $path\n");
        continue;
    }
    if (preg_match('/\.png$/i', $path)) {
        imagepalettetotruecolor($img);
        imagealphablending($img, true);
        imagesavealpha($img, true);
    }

    $w = imagesx($img);
    if ($w > MAX_WIDTH) {
        $scaled = imagescale($img, MAX_WIDTH, -1, IMG_BICUBIC);
        if ($scaled) {
            imagedestroy($img);
            $img = $scaled;
            imagesavealpha($img, true);
        }
    }

    imagewebp($img, $out, QUALITY);
    imagedestroy($img);

    $before = filesize($path);
    $after  = filesize($out);
    if ($after >= $before) {
        // WebP made it bigger (tiny PNG icons can): drop it, build keeps the original.
        unlink($out);
        continue;
    }
    $saved += $before - $after;
    $count++;
}

printf("Converted %d images, saved %.1f MB\n", $count, $saved / 1048576);
