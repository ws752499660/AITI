import QRCode from 'qrcode';

export const generateShareCard = async (resultData) => {
  return new Promise(async (resolve, reject) => {
    try {
      const { mainMatch, subMatch, dimensionResults } = resultData;
      const model = mainMatch.model;
      
      // Dimensions
      const width = 1080;
      const height = 1920;
      
      // Create hidden canvas
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      
      // Constants for colors matches DESIGN.md
      const colors = {
        parchment: '#f5f4ed',
        ivory: '#faf9f5',
        nearBlack: '#141413',
        terracotta: '#c96442',
        oliveGray: '#5e5d59',
        borderCream: '#f0eee6',
        warmSand: '#e8e6dc'
      };
      
      // Fonts
      const serifFont = 'Georgia, serif';
      const sansFont = 'Inter, system-ui, sans-serif';
      
      // Helper to wrap text
      const wrapText = (context, text, x, y, maxWidth, lineHeight) => {
        const words = text.split('');
        let line = '';
        let currentY = y;
        
        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n];
          const metrics = context.measureText(testLine);
          const testWidth = metrics.width;
          
          if (testWidth > maxWidth && n > 0) {
            context.fillText(line, x, currentY);
            line = words[n];
            currentY += lineHeight;
          } else {
            line = testLine;
          }
        }
        context.fillText(line, x, currentY);
        return currentY + lineHeight;
      };

      // 1. Fill Background
      ctx.fillStyle = colors.parchment;
      ctx.fillRect(0, 0, width, height);
      
      // 2. Draw subtle border/frame
      ctx.strokeStyle = colors.terracotta;
      ctx.lineWidth = 4;
      ctx.strokeRect(40, 40, width - 80, height - 80);
      
      // 3. Header Text
      ctx.fillStyle = colors.nearBlack;
      ctx.textAlign = 'center';
      
      ctx.font = `600 40px ${sansFont}`;
      ctx.letterSpacing = '8px';
      ctx.fillText('AITI P E R S O N A L I T Y', width/2, 160);
      
      ctx.font = `italic 36px ${serifFont}`;
      ctx.fillStyle = colors.oliveGray;
      ctx.fillText('测测你内心是哪个 AI 模型', width/2, 220);
      
      // 4. Main Result Card
      const cardY = 320;
      const cardHeight = 520; // Increased to accommodate tagline without overlap
      ctx.fillStyle = colors.ivory;
      ctx.shadowColor = 'rgba(0,0,0,0.05)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 10;
      
      // Draw rounded rect
      const radius = 32;
      ctx.beginPath();
      ctx.moveTo(80 + radius, cardY);
      ctx.lineTo(width - 80 - radius, cardY);
      ctx.quadraticCurveTo(width - 80, cardY, width - 80, cardY + radius);
      ctx.lineTo(width - 80, cardY + cardHeight - radius);
      ctx.quadraticCurveTo(width - 80, cardY + cardHeight, width - 80 - radius, cardY + cardHeight);
      ctx.lineTo(80 + radius, cardY + cardHeight);
      ctx.quadraticCurveTo(80, cardY + cardHeight, 80, cardY + cardHeight - radius);
      ctx.lineTo(80, cardY + radius);
      ctx.quadraticCurveTo(80, cardY, 80 + radius, cardY);
      ctx.closePath();
      ctx.fill();
      
      // Reset shadow for text
      ctx.shadowColor = 'transparent';

      // Load and draw logo
      const img = new Image();
      img.src = model.logo;
      await new Promise(res => {
        img.onload = res;
        img.onerror = res;
      });

      if (img.width > 0) {
        ctx.save();
        ctx.beginPath();
        // Circular clip for logo
        ctx.arc(width/2, cardY + 120, 60, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, width/2 - 60, cardY + 60, 120, 120);
        ctx.restore();
      }
      
      // Card content
      ctx.fillStyle = colors.terracotta;
      ctx.font = `italic 32px ${serifFont}`;
      // Move text down to accommodate logo
      ctx.fillText('经检测，你的驱动核心是', width/2, cardY + 240);
      
      ctx.fillStyle = colors.nearBlack;
      ctx.font = `bold 120px ${serifFont}`;
      ctx.fillText(model.code, width/2, cardY + 330);
      
      ctx.font = `500 48px ${serifFont}`;
      ctx.fillText(`${model.name} : ${model.title}`, width/2, cardY + 390);
      
      ctx.fillStyle = colors.terracotta;
      ctx.font = `500 36px ${sansFont}`;
      ctx.fillText(`"${model.tagline}"`, width/2, cardY + 460); // Moved down to avoid overlap
      
      // 5. Dimension Bars Chart
      const chartStartY = 880;
      ctx.textAlign = 'left';
      
      dimensionResults.forEach((dim, index) => {
        const yPos = chartStartY + (index * 130);
        
        // Header
        ctx.fillStyle = colors.nearBlack;
        ctx.font = `bold 32px ${sansFont}`;
        ctx.fillText(`${dim.emoji} ${dim.name}`, 120, yPos);
        
        ctx.fillStyle = colors.terracotta;
        ctx.textAlign = 'right';
        ctx.fillText(`${dim.score} / 10`, width - 120, yPos);
        
        // Background Bar
        ctx.textAlign = 'left';
        ctx.fillStyle = colors.warmSand;
        ctx.beginPath();
        ctx.roundRect(120, yPos + 24, width - 240, 24, 12);
        ctx.fill();
        
        // Active Bar
        ctx.fillStyle = colors.terracotta;
        const activeWidth = Math.max(24, ((width - 240) * dim.percentage) / 100);
        ctx.beginPath();
        ctx.roundRect(120, yPos + 24, activeWidth, 24, 12);
        ctx.fill();
        
        // Labels
        ctx.fillStyle = colors.oliveGray;
        ctx.font = `28px ${sansFont}`;
        ctx.fillText(dim.leftLabel, 120, yPos + 80);
        ctx.textAlign = 'right';
        ctx.fillText(dim.rightLabel, width - 120, yPos + 80);
        ctx.textAlign = 'left';
      });
      
      // 6. Sub match
      ctx.textAlign = 'center';
      ctx.fillStyle = colors.nearBlack;
      ctx.font = `italic 32px ${serifFont}`;
      ctx.fillText(`+ 隐藏核心: ${subMatch.model.name} (${subMatch.similarity}% 相似)`, width/2, 1600);
      
      // 7. Footer text & QR Code
      const domain = 'https://aiti.quan9biz.dpdns.org/';
      
      // QR Code generation
      try {
        const qrSize = 180;
        const qrDataUrl = await QRCode.toDataURL(domain, {
          margin: 1,
          color: {
            dark: colors.nearBlack,
            light: colors.ivory
          }
        });
        
        const qrImg = new Image();
        qrImg.src = qrDataUrl;
        await new Promise(res => qrImg.onload = res);
        
        ctx.drawImage(qrImg, width/2 - qrSize/2, height - 380, qrSize, qrSize);
      } catch (err) {
        console.error('QR generation failed', err);
      }

      ctx.fillStyle = colors.oliveGray;
      ctx.font = `28px ${sansFont}`;
      ctx.fillText(`扫码或访问 aiti.quan9biz.dpdns.org 获取你的 AI 匹配`, width/2, height - 120);
      
      // Download process
      const imageUrl = canvas.toDataURL('image/png', 1.0);
      
      // Trigger download
      const link = document.createElement('a');
      link.download = `AITI-我的AI人格-${model.code}.png`;
      link.href = imageUrl;
      
      // Handle mobile/PWA specific download contexts if necessary
      // For general web:
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      resolve(true);
      
    } catch (e) {
      reject(e);
    }
  });
};
