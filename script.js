
        const audio = document.getElementById('monAudio');
        const icon = document.getElementById('icon');

        function toggleAudio() {
            if (audio.paused) {
                audio.play();
                icon.innerText = "⏸️"; // Change l'icône en pause
            } else {
                audio.pause();
                icon.innerText = "▶️"; // Change l'icône en play
            }
        }

        // Remet l'icône Play quand l'audio est fini
        audio.onended = function() {
            icon.innerText = "▶️";
        };
