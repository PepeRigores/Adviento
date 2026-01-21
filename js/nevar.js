const snowflakeCount = 60; // número de copos
    for(let i = 0; i < snowflakeCount; i++) {
      const flake = document.createElement("div");
      flake.classList.add("snowflake");
      
      // tamaños aleatorios de los copos
      const size = Math.random() * 6 + 4; // entre 4px y 10px
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;

      // posición inicial horizontal al azar
      flake.style.left = `${Math.random() * 100}vw`;

      // velocidad aleatoria
      const duration = Math.random() * 8 + 8; // entre 8s y 16s
      flake.style.animationDuration = `${duration}s`;

      // retraso para que no caigan todos juntos
      flake.style.animationDelay = `-${Math.random() * duration}s`;

      // fase de rotación aleatoria
      flake.style.transform = `rotate(${Math.random() * 360}deg)`;

      document.body.appendChild(flake);
    }
