function printSection(id) {
      const el = document.getElementById(id);
      const originalContent = document.body.innerHTML;

      // Clonamos el nodo para manipularlo sin afectar la vista actual antes de imprimir
      const clone = el.cloneNode(true);

      // Convertir valores de inputs/textarea a texto estático para el clon de impresión
      clone.querySelectorAll('input, textarea').forEach(input => {
        const span = document.createElement('span');
        span.style.display = 'block';
        span.style.padding = '5px';
        span.style.borderBottom = '1px solid #eee';
        span.style.minHeight = '1.2em';
        span.innerText = input.value || '(Vacío)';
        input.parentNode.replaceChild(span, input);
      });

      document.body.innerHTML = `
                <div style="padding: 40px; font-family: 'Inter', sans-serif;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #7a1520; padding-bottom: 10px; margin-bottom: 20px;">
                        <h1 style="color: #7a1520; margin:0;">XATHEK IMPORTS</h1>
                        <p style="margin:0; font-size: 12px; color: #666;">Documento de Operación Estratégica</p>
                    </div>
                    ${clone.outerHTML}
                    <div style="margin-top: 30px; font-size: 10px; color: #999; text-align: center; border-top: 1px solid #eee; padding-top: 10px;">
                        Este documento es de uso interno del sistema XATHEK. La información es estimada.
                    </div>
                </div>
            `;
      window.print();
      window.location.reload();
    }
