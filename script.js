// =======================================
// CONFIGURACIÓN FIREBASE
// =======================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getDatabase,
    ref,
    set,
    get,
    update,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCUpZpTevBWKV75BQkmkqDdS2A_T_1jqSo",
  authDomain: "streamforge-33.firebaseapp.com",
  databaseURL: "https://streamforge-33-default-rtdb.firebaseio.com",
  projectId: "streamforge-33",
  storageBucket: "streamforge-33.firebasestorage.app",
  messagingSenderId: "303146557642",
  appId: "1:303146557642:web:19d1f156aafe8d2d545433",
  measurementId: "G-GSK77TS911"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// =======================================
// TU PANEL
// =======================================

async function updatePoints(username, amount) {
    if (!username || !amount) return;

    const userRef = ref(db, `users/${username}`);

    const snapshot = await get(userRef);
    const currentPoints = snapshot.exists() ? snapshot.val().points || 0 : 0;

    const newTotal = currentPoints + amount;

    await update(userRef, { points: newTotal });

    alert(`Puntos actualizados: ${username} ahora tiene ${newTotal}`);
}

async function saveAction(actionName, value) {
    const actionRef = ref(db, `actions/${actionName}`);
    await set(actionRef, { value: value });
    alert(`Acción guardada: ${actionName}`);
}

function listenActions() {
    const actionsRef = ref(db, "actions/");
    onValue(actionsRef, (snapshot) => {
        const data = snapshot.val();
        console.log("Acciones actualizadas:", data);

        const box = document.getElementById("actions-box");
        if (box) {
            box.innerHTML = JSON.stringify(data, null, 2);
        }
    });
}

document.getElementById("update-btn")?.addEventListener("click", () => {
    const u = document.getElementById("username").value.trim();
    const pts = parseInt(document.getElementById("points").value);
    updatePoints(u, pts);
});

document.getElementById("save-action-btn")?.addEventListener("click", () => {
    const name = document.getElementById("action-name").value.trim();
    const val = document.getElementById("action-value").value.trim();
    saveAction(name, val);
});

listenActions();
