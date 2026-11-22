/* helpers/imageStorage.js */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FOTOS_DIR = path.join(__dirname, '..', 'fotos');

const ensureFotosDir = () => {
  if (!fs.existsSync(FOTOS_DIR)) {
    fs.mkdirSync(FOTOS_DIR, { recursive: true });
  }
};

const isRemoteUrl = (v) => /^https?:\/\//i.test(String(v || '').trim());

const detectImageExtension = (buffer) => {
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpg';
  if (buffer.subarray(0, 6).toString('ascii').match(/^GIF8[79]a$/)) return 'gif';
  if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') return 'webp';
  if (buffer.subarray(0, 2).toString('ascii') === 'BM') return 'bmp';
  if (buffer.subarray(4, 8).toString('ascii') === 'ftyp' && ['avif', 'avis'].includes(buffer.subarray(8, 12).toString('ascii'))) return 'avif';
  return null;
};

const badImage = (msg) => Object.assign(new Error(msg), { status: 400 });

const parseBase64Image = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return null;
  if (isRemoteUrl(trimmed)) return { kind: 'url', value: trimmed };

  let base64 = trimmed;
  if (trimmed.startsWith('data:')) {
    const matches = trimmed.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/i);
    if (!matches) throw badImage('La imagen base64 es inválida');
    base64 = matches[2];
  }
  const normalized = base64.replace(/\s/g, '');
  if (!normalized || !/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) || normalized.length % 4 === 1) {
    throw badImage('La imagen base64 es inválida');
  }
  const buffer = Buffer.from(normalized, 'base64');
  if (!buffer || buffer.length === 0) throw badImage('La imagen base64 es inválida');
  if (buffer.length > 10 * 1024 * 1024) throw badImage('La imagen no puede superar 10 MB');

  const ext = detectImageExtension(buffer);
  if (!ext) throw badImage('El contenido no corresponde a una imagen PNG, JPEG, GIF, WebP, BMP o AVIF válida');
  return { kind: 'file', buffer, extension: ext };
};

/**
 * Guarda una imagen (base64 o URL) en /fotos. Devuelve { url, created, absolutePath }.
 * Si la entrada ya es una URL remota, la devuelve tal cual sin escribir nada.
 */
const saveImage = (value, prefix = 'img') => {
  const parsed = parseBase64Image(value);
  if (!parsed) return { url: null, created: false };
  if (parsed.kind === 'url') return { url: parsed.value, created: false };

  ensureFotosDir();
  const digest = crypto.createHash('sha256').update(parsed.buffer).digest('hex');
  const fileName = `${prefix}-${digest}.${parsed.extension}`;
  const filePath = path.join(FOTOS_DIR, fileName);
  const existedBefore = fs.existsSync(filePath);

  fs.writeFileSync(filePath, parsed.buffer);
  return {
    url: `/fotos/${fileName}`,
    created: !existedBefore,
    absolutePath: filePath
  };
};

/** Borra un archivo local si la url es tipo "/fotos/<archivo>". Ignora URLs remotas. */
const deleteImageByUrl = (url) => {
  if (!url) return;
  const str = String(url);
  if (isRemoteUrl(str)) return;

  const fileName = str.startsWith('/fotos/')
    ? str.replace(/^\/fotos\//, '').split('?')[0].split('#')[0]
    : path.basename(str);

  if (!fileName) return;
  const filePath = path.join(FOTOS_DIR, fileName);
  if (fs.existsSync(filePath)) {
    try { fs.unlinkSync(filePath); } catch (_) { /* ignore */ }
  }
};

/** Limpia archivos recién creados (rollback). */
const cleanupCreatedImages = (created) => {
  for (const item of created || []) {
    if (item && item.created && item.absolutePath && fs.existsSync(item.absolutePath)) {
      try { fs.unlinkSync(item.absolutePath); } catch (_) { /* ignore */ }
    }
  }
};

module.exports = {
  FOTOS_DIR,
  saveImage,
  deleteImageByUrl,
  cleanupCreatedImages
};