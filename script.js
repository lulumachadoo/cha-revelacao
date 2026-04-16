// 🔥 CONFIG FIREBASE (VOCÊ VAI PEGAR NO SITE DO FIREBASE)
const firebaseConfig = {
  apiKey: "AIzaSyD4ZOQl4u05D8cUvsjZqE-sxBJvjntA9qQ",
  authDomain: "charevelacao-bebe.firebaseapp.com",
  projectId: "charevelacao-bebe",
  storageBucket: "charevelacao-bebe.firebasestorage.app",
  messagingSenderId: "66955749514",
  appId: "1:66955749514:web:019da3435d7fd8ee442573",
  measurementId: "G-W2LEVTZBHS"
}
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

// LOGIN GOOGLE
function loginGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider);
}

// USUÁRIO LOGADO
auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";

    document.getElementById("userNome").innerText = `Olá, ${user.displayName}`;

    carregarMensagens();
  }
});

// VOTAR
function votar(palpite) {
  const user = auth.currentUser;

  db.collection("mensagens").doc(user.uid).set({
    nome: user.displayName,
    palpite: palpite,
    mensagem: "",
  }, { merge: true });

  alert("Palpite registrado!");
}

// ENVIAR MENSAGEM
function enviarMensagem() {
  const user = auth.currentUser;
  const texto = document.getElementById("mensagemInput").value;

  db.collection("mensagens").doc(user.uid).set({
    nome: user.displayName,
    mensagem: texto,
  }, { merge: true });

  document.getElementById("mensagemInput").value = "";
}

// LISTAR MENSAGENS
function carregarMensagens() {
  db.collection("mensagens").onSnapshot(snapshot => {
    let html = "";

    snapshot.forEach(doc => {
      const data = doc.data();

      html += `
        <div style="margin-bottom:10px">
          <strong>${data.nome}</strong><br>
          💌 ${data.mensagem || ""}<br>
          🎯 ${data.palpite || ""}
        </div>
      `;
    });

    document.getElementById("listaMensagens").innerHTML = html;
  });
}
