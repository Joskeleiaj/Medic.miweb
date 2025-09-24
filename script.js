// Datos de pacientes de ejemplo
let patients = {
    'Paciente 1': {
        password: 'Paciente 1',
        name: 'Javier Abisay Manzano Puga',
        age: 17,
        condition: 'Alergias estacionales y asma leve',
        medications: [
            { name: 'Loratadina', dosage: '10mg, 1 tableta', schedule: 'Mañana, 8:00 AM', notes: 'Tomar con agua, evitar alcohol' },
            { name: 'Salbutamol inhalador', dosage: '2 puffs', schedule: 'Según necesidad, máximo 4 veces al día', notes: 'Usar solo si hay síntomas' }
        ]
    },
    'Paciente 2': {
        password: 'Paciente 2',
        name: 'Ana María González Ruiz',
        age: 28,
        condition: 'Hipertensión arterial',
        medications: [
            { name: 'Enalapril', dosage: '20mg, 1 tableta', schedule: 'Noche, 9:00 PM', notes: 'Monitorear presión diariamente' },
            { name: 'Aspirina', dosage: '100mg, 1 tableta', schedule: 'Mañana, con desayuno', notes: 'Para prevención cardiovascular' }
        ]
    },
    'Paciente 3': {
        password: 'Paciente 3',
        name: 'Carlos Eduardo López Herrera',
        age: 45,
        condition: 'Diabetes tipo 2 y obesidad',
        medications: [
            { name: 'Metformina', dosage: '500mg, 2 tabletas', schedule: 'Con comidas, mañana y noche', notes: 'Controlar glucosa en sangre' },
            { name: 'Atorvastatina', dosage: '20mg, 1 tableta', schedule: 'Noche, antes de dormir', notes: 'Para colesterol alto' }
        ]
    }
};

// Guardar datos en localStorage si no existen
if (!localStorage.getItem('patients')) {
    localStorage.setItem('patients', JSON.stringify(patients));
} else {
    patients = JSON.parse(localStorage.getItem('patients'));
}

let currentUser = null;
let editingPatientUsername = null;

// Función para guardar datos
function saveData() {
    localStorage.setItem('patients', JSON.stringify(patients));
}

// Navegación entre pantallas
document.getElementById('nav-patient-login-btn').addEventListener('click', () => {
    showScreen('patient-login-screen');
});

document.getElementById('nav-admin-login-btn').addEventListener('click', () => {
    showScreen('admin-login-screen');
});

document.getElementById('back-to-patient-login').addEventListener('click', () => {
    showScreen('patient-login-screen');
});

// Función para mostrar una pantalla y ocultar las demás
function showScreen(screenId) {
    document.getElementById('patient-login-screen').style.display = 'none';
    document.getElementById('admin-login-screen').style.display = 'none';
    document.getElementById('patient-dashboard').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'none';
    
    document.getElementById(screenId).style.display = 'flex';
    if (screenId === 'patient-dashboard' || screenId === 'admin-dashboard') {
        document.getElementById(screenId).style.display = 'block';
    }
}

// Login de paciente
document.getElementById('patient-login-btn-form').addEventListener('click', () => {
    const username = document.getElementById('patient-username').value.trim();
    const password = document.getElementById('patient-password').value.trim();

    if (patients[username] && patients[username].password === password) {
        currentUser = username;
        showPatientDashboard();
    } else {
        alert('Usuario o contraseña incorrectos. Ejemplo: "Paciente 1" / "Paciente 1"');
    }
});

// Login de admin
document.getElementById('admin-login-btn-form').addEventListener('click', () => {
    const username = document.getElementById('admin-username').value.trim();
    const password = document.getElementById('admin-password').value.trim();

    if (username === 'Admin1' && password === 'Admin1') {
        currentUser = 'admin';
        showAdminDashboard();
    } else {
        alert('Credenciales de administrador incorrectas. Usa "Admin1" / "Admin1"');
    }
});

// Mostrar dashboard del paciente
function showPatientDashboard() {
    const patient = patients[currentUser];
    
    document.getElementById('patient-name').textContent = patient.name;
    document.getElementById('patient-age').textContent = patient.age + ' años';
    document.getElementById('patient-condition').textContent = patient.condition;
    
    const medsList = document.getElementById('medications-list');
    medsList.innerHTML = '';
    
    if (patient.medications && patient.medications.length > 0) {
        patient.medications.forEach(med => {
            const card = document.createElement('div');
            card.className = 'medication-card';
            card.innerHTML = `
                <h4><i class="fas fa-pills"></i> ${med.name}</h4>
                <p><strong>Dosis:</strong> ${med.dosage}</p>
                <p class="schedule"><strong>Horario:</strong> ${med.schedule}</p>
                <p><strong>Notas:</strong> ${med.notes}</p>
            `;
            medsList.appendChild(card);
        });
    } else {
        medsList.innerHTML = '<p>No hay medicamentos registrados.</p>';
    }
    
    showScreen('patient-dashboard');
}

// Mostrar dashboard de admin
function showAdminDashboard() {
    loadPatientList();
    showScreen('admin-dashboard');
}

// Cargar lista de pacientes en admin
function loadPatientList() {
    const list = document.getElementById('patient-list');
    list.innerHTML = '';
    
    Object.keys(patients).forEach(username => {
        const patient = patients[username];
        
        const item = document.createElement('div');
        item.className = 'patient-item';
        item.innerHTML = `
            <strong>${patient.name}</strong><br>
            <small>Usuario: ${username}</small><br>
            <small>Edad: ${patient.age} años</small>
        `;
        
        item.addEventListener('click', () => {
            editingPatientUsername = username;
            showPatientDetails(patient);
        });
        
        list.appendChild(item);
    });
}

// Mostrar detalles del paciente seleccionado en admin
function showPatientDetails(patient) {
    document.getElementById('selected-patient-details').style.display = 'block';
    document.getElementById('editing-username').value = editingPatientUsername;
    document.getElementById('edit-name').value = patient.name;
    document.getElementById('edit-age').value = patient.age;
    document.getElementById('edit-condition').value = patient.condition;
    
    const medsList = document.getElementById('edit-medications-list');
    medsList.innerHTML = '';
    
    if (patient.medications) {
        patient.medications.forEach((med, index) => {
            const card = document.createElement('div');
            card.className = 'medication-card';
            card.innerHTML = `
                <h4>${med.name}</h4>
                <p>Dosis: ${med.dosage}</p>
                <p>Horario: ${med.schedule}</p>
                <p>Notas: ${med.notes}</p>
                <button class="delete-btn" data-index="${index}">x</button>
            `;
            card.querySelector('.delete-btn').addEventListener('click', () => {
                deleteMedication(editingPatientUsername, index);
            });
            medsList.appendChild(card);
        });
    }
}

// Agregar nuevo medicamento en el panel de admin
document.getElementById('add-new-med').addEventListener('click', () => {
    if (!editingPatientUsername) {
        alert('Primero selecciona un paciente para editar.');
        return;
    }
    
    const name = document.getElementById('new-med-name').value.trim();
    const dosage = document.getElementById('new-med-dosage').value.trim();
    const schedule = document.getElementById('new-med-schedule').value.trim();
    const notes = document.getElementById('new-med-notes').value.trim();
    
    if (name && dosage && schedule) {
        const newMed = { name, dosage, schedule, notes };
        
        if (!patients[editingPatientUsername].medications) {
            patients[editingPatientUsername].medications = [];
        }
        patients[editingPatientUsername].medications.push(newMed);
        saveData();
        showPatientDetails(patients[editingPatientUsername]);
        
        // Limpiar campos
        document.getElementById('new-med-name').value = '';
        document.getElementById('new-med-dosage').value = '';
        document.getElementById('new-med-schedule').value = '';
        document.getElementById('new-med-notes').value = '';
    } else {
        alert('Por favor, completa los campos del nuevo medicamento.');
    }
});

// Eliminar medicamento en el panel de admin
function deleteMedication(username, index) {
    patients[username].medications.splice(index, 1);
    saveData();
    showPatientDetails(patients[username]);
}

// Guardar cambios en el panel de admin
document.getElementById('save-edits').addEventListener('click', () => {
    if (!editingPatientUsername) return;
    
    patients[editingPatientUsername].name = document.getElementById('edit-name').value;
    patients[editingPatientUsername].age = parseInt(document.getElementById('edit-age').value);
    patients[editingPatientUsername].condition = document.getElementById('edit-condition').value;
    
    saveData();
    alert('Cambios guardados con éxito!');
    loadPatientList();
});

// Limpiar selección de paciente en admin
document.getElementById('clear-selection').addEventListener('click', () => {
    editingPatientUsername = null;
    document.getElementById('selected-patient-details').style.display = 'none';
});

// Agregar nuevo paciente en admin
document.getElementById('add-new-patient').addEventListener('click', () => {
    const username = document.getElementById('new-username').value.trim();
    const password = document.getElementById('new-password').value.trim();
    const name = document.getElementById('new-name').value.trim();
    const age = parseInt(document.getElementById('new-age').value);
    const condition = document.getElementById('new-condition').value.trim();
    
    if (username && password && name && !isNaN(age)) {
        if (patients[username]) {
            alert('El usuario ya existe. Elige otro.');
            return;
        }
        
        patients[username] = {
            password: password,
            name: name,
            age: age,
            condition: condition,
            medications: []
        };
        
        saveData();
        alert('Nuevo paciente agregado con éxito!');
        loadPatientList();
        
        // Limpiar campos
        document.getElementById('new-username').value = '';
        document.getElementById('new-password').value = '';
        document.getElementById('new-name').value = '';
        document.getElementById('new-age').value = '';
        document.getElementById('new-condition').value = '';
    } else {
        alert('Por favor, completa todos los campos del nuevo paciente.');
    }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    currentUser = null;
    editingPatientUsername = null;
    showScreen('patient-login-screen');
});

document.getElementById('logout-admin-btn').addEventListener('click', () => {
    currentUser = null;
    editingPatientUsername = null;
    showScreen('admin-login-screen');
});

// Mostrar la pantalla de inicio al cargar
showScreen('patient-login-screen');
