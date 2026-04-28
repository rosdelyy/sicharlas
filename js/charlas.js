let charlas = [];
class Charla {
    constructor(usuario, cuenta, charla, cupo) {
        this._usuario = usuario;
        this._cuenta = cuenta;
        this._charla = charla;
        this._cupo = cupo;
    }
}

function guardar() {
    let usuario = document.getElementById('usuario').value;
    let cuenta = document.getElementById('cuenta').value;
    let charla = document.getElementById('charla').value;
    let cupo = document.getElementById('cupo').value;
    const newCharla = new Charla(usuario, cuenta, charla, cupo);
    charlas.push(newCharla);
    charlas.forEach((current) => {
        console.log(current);
    });
    alert('Registro exitoso!')
}
