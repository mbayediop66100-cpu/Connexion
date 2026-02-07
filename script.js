const btn = document.querySelector("button");
btn.addEventListener("click", function () {

    let email = document.querySelector("input[type='email']").value;
    let tel = document.querySelector("input[type='tel']").value;
    let pass = document.querySelector("input[type='password']").value;

    
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passRegex = /^(?=.*[0-9]).{6,}$/;

    if (email === "" || tel === "" || pass === "") {
        alert("Remplis tous les champs !");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Email invalide !");
        return;
    }

    if (!passRegex.test(pass)) {
        alert("Mot de passe faible (6 caractères + 1 chiffre minimum)");
        return;
    }
    alert("Connexion réussie !");
});
