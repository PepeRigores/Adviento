// Agregar tapaderas a todas las cajas
document.addEventListener('DOMContentLoaded', function() {
    const cajas = document.querySelectorAll('.cajas');
    
    cajas.forEach((caja) => {
        // No agregar tapadera a la caja 0 (header)
        if (caja.id === 'caja0' || caja.id === 'caja17' || caja.id === 'cajaVacia' || caja.id === 'caja22') {
            return;
        }
        
        // Crear el contenedor de la tapadera
        const tapadera = document.createElement('div');
        tapadera.className = 'tapadera';
        
        // Crear el número o contenido de la tapadera
        const numero = caja.id.replace('caja', '');
        tapadera.textContent = numero;
        
        // Agregar id y clase individual basado en el número
        tapadera.id = 'tapadera' + numero;
        tapadera.classList.add('tapadera');
        
        // Agregar la tapadera a la caja
        caja.appendChild(tapadera);
        
        // Agregar evento de hover
        caja.addEventListener('mouseenter', function() {
            tapadera.classList.add('abierta');
        });
        
        caja.addEventListener('mouseleave', function() {
            tapadera.classList.remove('abierta');
        });
    });
});
