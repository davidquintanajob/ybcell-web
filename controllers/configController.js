const fs = require('fs');
const path = require('path');
const { saveImage, deleteImageByUrl, cleanupCreatedImages } = require('../helpers/imageStorage');

const PRESENTATION_CONFIG_PATH = path.join(__dirname, '..', 'local_config', 'images-presentation.json');

const toPublicUrl = (req, image) => `${req.protocol}://${req.get('host')}${image}`;

const readPresentationImages = () => {
  if (!fs.existsSync(PRESENTATION_CONFIG_PATH)) return [];
  const images = JSON.parse(fs.readFileSync(PRESENTATION_CONFIG_PATH, 'utf8'));
  if (!Array.isArray(images) || !images.every((image) => typeof image === 'string')) {
    throw new Error('La configuración de imágenes de presentación no es válida');
  }
  return images;
};

module.exports = () => ({
  getPresentationImages: (req, res, next) => {
    try {
      const images = readPresentationImages().map((image) =>
        toPublicUrl(req, image)
      );
      res.json({ images });
    } catch (error) {
      next(error);
    }
  },

  putPresentationImages: (req, res, next) => {
    const images = req.body && req.body.images;
    if (!Array.isArray(images) || images.some((image) =>
      typeof image !== 'string' || !image.trim() || /^https?:\/\//i.test(image.trim())
    )) {
      return res.status(400).json({
        message: 'images debe ser un arreglo de cadenas base64 no vacías'
      });
    }

    const createdImages = [];
    try {
      const previousImages = readPresentationImages();
      const imageUrls = images.map((image, index) => {
        const saved = saveImage(image, `images-presentation-${index}`);
        if (!saved.url) {
          throw Object.assign(new Error(`No se pudo procesar images[${index}]`), { status: 400 });
        }
        if (saved.created) createdImages.push(saved);
        return saved.url;
      });

      const dataDirectory = path.dirname(PRESENTATION_CONFIG_PATH);
      fs.mkdirSync(dataDirectory, { recursive: true });
      fs.writeFileSync(PRESENTATION_CONFIG_PATH, JSON.stringify(imageUrls, null, 2));

      previousImages
        .filter((image) => !imageUrls.includes(image))
        .forEach(deleteImageByUrl);

      res.json({ images: imageUrls.map((image) => toPublicUrl(req, image)) });
    } catch (error) {
      cleanupCreatedImages(createdImages);
      next(error);
    }
  }
});
