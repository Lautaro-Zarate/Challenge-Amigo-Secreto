        let friends = [];

        function addName() {
            const input = document.getElementById('nameInput');
            const name = input.value;
            
            if (name === '') {
                alert('Por favor, escribe un nombre');
                return;
            }
            
            if (friends.includes(name)) {
                alert('Este nombre ya está en la lista');
                return;
            }
            
            friends.push(name);
            input.value = '';
            updateNamesList();
            hideResult();
        }

        function drawName() {
            if (friends.length === 0) {
                alert('Añade al menos un nombre para sortear');
                return;
            }
            
            const randomName = Math.floor(Math.random() * friends.length);
            const selectedName = friends[randomName];
            
            const resultDiv = document.getElementById('result');
            resultDiv.innerHTML = `<p class="winner"> ¡El amigo secreto es: <span class="span-winner">${selectedName}</span>!</p>`;
            resultDiv.style.display = 'block';
        }

        function updateNamesList() {
            const namesList = document.getElementById('namesList');
            
            if (friends.length === 0) {
                namesList.innerHTML = '<span class="empty-message">No hay ningún nombre todavía</span>';
            } else {
                namesList.innerHTML = friends.map(name => 
                    `<span class="name-item">${name}</span>`
                ).join('');
            }
        }

        function hideResult() {
            document.getElementById('result').style.display = 'none';
        }
