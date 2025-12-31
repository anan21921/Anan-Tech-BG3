/**
 * Downloads the current image cropped to specific millimeter dimensions at 300 DPI.
 * @param dataUrl The base64 image data.
 * @param widthMm Target width in mm.
 * @param heightMm Target height in mm.
 * @param fileName Filename for download.
 */
export const downloadCroppedImage = (
    dataUrl: string,
    widthMm: number,
    heightMm: number,
    fileName: string
  ): void => {
    const img = new Image();
    img.onload = () => {
      // 300 DPI calculation
      // 1 inch = 25.4 mm
      // Pixels = (mm / 25.4) * DPI
      const dpi = 300;
      const targetWidthPx = Math.round((widthMm / 25.4) * dpi);
      const targetHeightPx = Math.round((heightMm / 25.4) * dpi);
  
      const canvas = document.createElement('canvas');
      canvas.width = targetWidthPx;
      canvas.height = targetHeightPx;
      const ctx = canvas.getContext('2d');
  
      if (!ctx) return;
  
      // Draw image to cover (center crop)
      // Calculate aspect ratios
      const sourceAspect = img.width / img.height;
      const targetAspect = targetWidthPx / targetHeightPx;
  
      let renderWidth, renderHeight, offsetX, offsetY;
  
      if (sourceAspect > targetAspect) {
        // Source is wider than target: Clip width
        renderHeight = targetHeightPx;
        renderWidth = img.width * (targetHeightPx / img.height);
        offsetX = (targetWidthPx - renderWidth) / 2; // Center horizontally
        offsetY = 0;
      } else {
        // Source is taller than target: Clip height
        renderWidth = targetWidthPx;
        renderHeight = img.height * (targetWidthPx / img.width);
        offsetX = 0;
        offsetY = (targetHeightPx - renderHeight) / 2; // Center vertically
      }
  
      // Fill background white just in case
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetWidthPx, targetHeightPx);
      
      // Draw image
      ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
  
      // Trigger download
      const link = document.createElement('a');
      link.download = fileName;
      link.href = canvas.toDataURL('image/jpeg', 0.95);
      link.click();
    };
    img.src = dataUrl;
  };