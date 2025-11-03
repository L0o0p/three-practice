// Textures are served from Vite `public/` at root `/...`
import ao from '/coast_ao_1k.jpg'
import diff from '/coast_diff_1k.jpg'
import disp from '/coast_disp_1k.png'
// Available files in public are `coast_gl_1k.exr` and `coast_rough_1k.exr`.
// If normal/rough EXR are needed, load via appropriate loader (e.g., EXRLoader).
// For now export placeholders (undefined) to avoid broken imports.
// Consumers should handle undefined or use EXRLoader directly.

export const sources = {
    ao,
    diff,
    disp
} // 导出纹理对象
