class IMC {
    constructor(a, p) {
        this.altura = a;
        this.peso = p;
    }

    calcular() {
        const IMC = this.peso / Math.pow((this.altura)/100, 2);
        return IMC.toFixed(2);
    }

    IMG() {
        const imc = this.calcular();
        let img = "";

        if (imc < 18.5) {
            img = "IMC/figura1.png";
        }
        else if (imc < 24.9) {
            img = "IMC/figura2.png";
        }
        else if (imc < 29.9) {
            img = "IMC/figura3.png";
        }
        else if (imc < 34.9) {
            img = "IMC/figura4.png";
        }
        else {
            img = "IMC/figura5.png";
        }

        return img;
    }

    tet() {
        const imc = this.calcular();
        let text = '';

        if (imc < 18.5) {
            text = "Peso Bajo";
        } 
        else if (imc < 24.9) {
            text = "Peso Normal";
        } 
        else if (imc < 29.9) {
            text = "Sobrepeso";
        } 
        else if (imc < 34.9) {
            text = "Obesidad I";
        } 
        else {
            text = "Obesidad II";
        }

        return text;
    }

    Union(){
        const imc = this.calcular();
        const text = this.tet();
        return `${imc}  ->  ${text}`;
    }
}

document.getElementById('formulario').addEventListener('submit', function (e) {
    e.preventDefault();

    const altura = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);


    const objIMC = new IMC(altura, peso);

    document.getElementById('resultado').innerHTML = objIMC.Union();
    document.getElementById('forma').src = objIMC.IMG();

});