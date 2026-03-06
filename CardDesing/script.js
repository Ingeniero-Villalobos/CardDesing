 const card = document.getElementById('preview-card');
      const btn = document.getElementById('preview-btn');
      const mainStage = document.getElementById('main-stage');
      const toast = document.getElementById('toast');
      
      const inputs = {
        blur: document.getElementById('input-blur'),
        opacity: document.getElementById('input-opacity'),
        border: document.getElementById('input-border'),
        radius: document.getElementById('input-radius'),
        color: document.getElementById('input-color'),
        btnColor: document.getElementById('input-btn-color'),
        btnTextColor: document.getElementById('input-btn-text-color'),
        btnRadius: document.getElementById('input-btn-radius'),
        btnOpacity: document.getElementById('input-btn-opacity'),
        btnBorder: document.getElementById('input-btn-border'),
        btnBlur: document.getElementById('input-btn-blur'),
        btnPadding: document.getElementById('input-btn-padding')
      };

      const values = {
        blur: document.getElementById('val-blur'),
        opacity: document.getElementById('val-opacity'),
        border: document.getElementById('val-border'),
        radius: document.getElementById('val-radius'),
        hex: document.getElementById('val-hex'),
        btnHex: document.getElementById('val-btn-hex'),
        btnTextHex: document.getElementById('val-btn-text-hex'),
        btnRadius: document.getElementById('val-btn-radius'),
        btnOpacity: document.getElementById('val-btn-opacity'),
        btnBorder: document.getElementById('val-btn-border'),
        btnBlur: document.getElementById('val-btn-blur'),
        btnPadding: document.getElementById('val-btn-padding')
      };

      const codeHtml = document.getElementById('code-html');
      const codeCss = document.getElementById('code-css');

      function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        } : null;
      }

      function updateUI() {
        const blur = inputs.blur.value;
        const opacity = inputs.opacity.value;
        const borderOpacity = inputs.border.value;
        const radius = inputs.radius.value;
        const colorHex = inputs.color.value;
        const rgb = hexToRgb(colorHex);

        const btnColorHex = inputs.btnColor.value;
        const btnTextColorHex = inputs.btnTextColor.value;
        const btnRadius = inputs.btnRadius.value;
        const btnOpacity = inputs.btnOpacity.value;
        const btnBorderOpacity = inputs.btnBorder.value;
        const btnBlur = inputs.btnBlur.value;
        const btnPadding = inputs.btnPadding.value;
        const btnRgb = hexToRgb(btnColorHex);

        // Update labels
        values.blur.textContent = `${blur}px`;
        values.opacity.textContent = parseFloat(opacity).toFixed(2);
        values.border.textContent = parseFloat(borderOpacity).toFixed(2);
        values.radius.textContent = `${radius}px`;
        values.hex.textContent = colorHex.toUpperCase();
        
        values.btnHex.textContent = btnColorHex.toUpperCase();
        values.btnTextHex.textContent = btnTextColorHex.toUpperCase();
        values.btnRadius.textContent = `${btnRadius}px`;
        values.btnOpacity.textContent = parseFloat(btnOpacity).toFixed(2);
        values.btnBorder.textContent = parseFloat(btnBorderOpacity).toFixed(2);
        values.btnBlur.textContent = `${btnBlur}px`;
        values.btnPadding.textContent = `${btnPadding}rem`;

        // CSS Variables Refactor
        const bgColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
        const borderColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${borderOpacity})`;
        const blurStyle = `blur(${blur}px)`;
        
        // Advanced Button Effects
        const btnBgColor = `rgba(${btnRgb.r}, ${btnRgb.g}, ${btnRgb.b}, ${btnOpacity})`;
        const btnBorderColor = `rgba(${btnRgb.r}, ${btnRgb.g}, ${btnRgb.b}, ${btnBorderOpacity})`;
        const btnBlurStyle = `blur(${btnBlur}px)`;
        const btnGradient = `linear-gradient(135deg, rgba(${btnRgb.r}, ${btnRgb.g}, ${btnRgb.b}, ${btnOpacity}) 0%, rgba(${Math.min(255, btnRgb.r + 40)}, ${Math.min(255, btnRgb.g + 40)}, ${Math.min(255, btnRgb.b + 40)}, ${btnOpacity}) 50%, rgba(${btnRgb.r}, ${btnRgb.g}, ${btnRgb.b}, ${btnOpacity}) 100%)`;
        const btnShadow = `0 4px 15px rgba(${btnRgb.r}, ${btnRgb.g}, ${btnRgb.b}, 0.2)`;
        const btnGlow = `0 8px 25px rgba(${btnRgb.r}, ${btnRgb.g}, ${btnRgb.b}, 0.4)`;

        card.style.setProperty('--card-bg-dyn', bgColor);
        card.style.setProperty('--card-blur-dyn', blurStyle);
        card.style.setProperty('--card-border-dyn', borderColor);
        card.style.setProperty('--card-radius-dyn', `${radius}px`);

        btn.style.setProperty('--btn-bg-dyn', btnGradient);
        btn.style.setProperty('--btn-radius-dyn', `${btnRadius}px`);
        btn.style.setProperty('--btn-text-dyn', btnTextColorHex);
        btn.style.setProperty('--btn-shadow-dyn', btnShadow);
        btn.style.setProperty('--btn-glow-dyn', btnGlow);
        btn.style.setProperty('--btn-border-dyn', btnBorderColor);
        btn.style.setProperty('--btn-blur-dyn', btnBlurStyle);
        btn.style.setProperty('--btn-padding-dyn', `${btnPadding}rem 1.5rem`);

        // Update Code Blocks
        const htmlString = `<div class="glass-card">\n  <h2>Título</h2>\n  <p>Descripción...</p>\n  <button class="glass-btn">Acción</button>\n</div>`;
        const cssString = `.glass-card {\n  background: ${bgColor};\n  backdrop-filter: ${blurStyle};\n  -webkit-backdrop-filter: ${blurStyle};\n  border: 1px solid ${borderColor};\n  border-radius: ${radius}px;\n  padding: clamp(1.5rem, 5vw, 3rem);\n  color: white;\n  max-width: 100%;\n  width: 400px;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n.glass-card:hover {\n  transform: translateY(-8px) scale(1.01);\n  box-shadow: 0 35px 70px -15px rgba(0, 0, 0, 0.6);\n}\n\n.glass-btn {\n  position: relative;\n  overflow: hidden;\n  background: ${btnGradient};\n  background-size: 250% 100%;\n  background-position: 0% 0%;\n  backdrop-filter: ${btnBlurStyle};\n  -webkit-backdrop-filter: ${btnBlurStyle};\n  border: 1px solid ${btnBorderColor};\n  border-radius: ${btnRadius}px;\n  padding: ${btnPadding}rem 1.5rem;\n  font-size: 1rem;\n  font-weight: 700;\n  color: ${btnTextColorHex};\n  cursor: pointer;\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n  box-shadow: ${btnShadow};\n}\n\n.glass-btn::after {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background: linear-gradient(to bottom right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%);\n  transform: rotate(45deg);\n  transition: all 0.6s ease;\n  pointer-events: none;\n  opacity: 0;\n}\n\n.glass-btn:hover::after {\n  left: 100%;\n  opacity: 1;\n}\n\n.glass-btn:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.1);\n  box-shadow: ${btnGlow};\n  background-position: 100% 0%;\n}\n\n@media (min-width: 640px) {\n  .glass-btn {\n    width: auto;\n  }\n}`;

        codeHtml.textContent = htmlString;
        codeCss.textContent = cssString;
      }

      function setBtnShape(shape) {
        const radiusInput = inputs.btnRadius;
        const radiusGroup = document.getElementById('btn-radius-group');
        
        document.querySelectorAll('[id^="shape-"]').forEach(el => el.classList.remove('active'));
        document.getElementById(`shape-${shape}`).classList.add('active');

        if (shape === 'pill') {
          radiusInput.value = 40;
          radiusGroup.style.opacity = '0.5';
          radiusGroup.style.pointerEvents = 'none';
        } else if (shape === 'square') {
          radiusInput.value = 0;
          radiusGroup.style.opacity = '0.5';
          radiusGroup.style.pointerEvents = 'none';
        } else {
          radiusGroup.style.opacity = '1';
          radiusGroup.style.pointerEvents = 'auto';
        }
        updateUI();
      }

      function switchTab(tab) {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');
        
        document.getElementById('tab-design').style.display = tab === 'design' ? 'block' : 'none';
        document.getElementById('tab-code').style.display = tab === 'code' ? 'block' : 'none';
      }

      function copyCode(id) {
        const text = document.getElementById(id).textContent;
        navigator.clipboard.writeText(text).then(() => {
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 2500);
        });
      }

      // Event Listeners
      Object.values(inputs).forEach(input => {
        input.addEventListener('input', updateUI);
      });

      // Initial call
      updateUI();