// Carga y muestra todos los contactos existentes desde el servidor
async function loadContacts() {
  // Realiza una solicitud GET a la API para obtener los contactos
  const res = await fetch('/api/contacts');

  // Convierte la respuesta a formato JSON
  const contacts = await res.json();

  // Obtiene la tabla donde se mostrarán los contactos
  const table = document.getElementById('contacts-table');

  // Limpia el contenido actual de la tabla
  table.innerHTML = '';

  // Itera sobre cada contacto y lo agrega a la tabla como una nueva fila
  contacts.forEach(contact => {
    table.innerHTML += `
      <tr>
        <td>
          <!-- Campo editable para el nombre -->
          <input value="${contact.name}" onchange="updateContact(${contact.id}, this.value, null)">
        </td>
        <td>
          <!-- Campo editable para el teléfono -->
          <input value="${contact.phone}" onchange="updateContact(${contact.id}, null, this.value)">
        </td>
        <td>
          <!-- Botón para eliminar el contacto -->
          <button onclick="deleteContact(${contact.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

// Agrega un nuevo contacto a la base de datos
async function addContact(name, phone) {
  // Realiza una solicitud POST para enviar los datos del nuevo contacto
  await fetch('/api/contacts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' // Se especifica que se envía JSON
    },
    body: JSON.stringify({ name, phone }) // Se convierte el objeto a JSON
  });

  // Vuelve a cargar la lista de contactos para mostrar el nuevo
  loadContacts();
}

// Actualiza un contacto existente con un nuevo nombre o teléfono
async function updateContact(id, name, phone) {
  // Busca la fila del contacto correspondiente usando su id
  const row = [...document.querySelectorAll('#contacts-table tr')].find(r =>
    r.querySelector('button').onclick.toString().includes(id)
  );

  // Si no se proporcionó un nuevo nombre, se toma el valor actual del input
  const newName = name || row.children[0].children[0].value;

  // Si no se proporcionó un nuevo teléfono, se toma el valor actual del input
  const newPhone = phone || row.children[1].children[0].value;

  // Realiza una solicitud PUT para actualizar el contacto en la base de datos
  await fetch(`/api/contacts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json' // Se especifica que se envía JSON
    },
    body: JSON.stringify({ name: newName, phone: newPhone }) // Se envían los nuevos datos
  });
}

// Elimina un contacto específico por su id
async function deleteContact(id) {
  // Realiza una solicitud DELETE a la API para eliminar el contacto
  await fetch(`/api/contacts/${id}`, {
    method: 'DELETE'
  });

  // Vuelve a cargar los contactos para reflejar los cambios
  loadContacts();
}

// Agrega un evento al formulario para manejar el envío de nuevos contactos
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault(); // Previene el comportamiento por defecto del formulario

  // Obtiene los valores de los campos de entrada
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;

  // Agrega el nuevo contacto con los valores obtenidos
  await addContact(name, phone);

  // Limpia el formulario después de enviar
  e.target.reset();
});

// Carga los contactos cuando se carga la página por primera vez
loadContacts();
