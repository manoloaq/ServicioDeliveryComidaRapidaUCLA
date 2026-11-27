export default class vEnvioBootstrap {
    inTipoEnvio;
    inNumeroGuia;
    inMontoPedido;
    inDistancia;
    inBolsoTermico;
    inHoraPico;
    inTiempoEntregaMin;
    datosMoto;
    datosBici;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inTipoEnvio = document.getElementById("envio_tipoEnvio");
        this.inNumeroGuia = document.getElementById("envio_inNumeroGuia");
        this.inMontoPedido = document.getElementById("envio_inMontoPedido");
        this.inDistancia = document.getElementById("envio_inDistancia");
        this.inBolsoTermico = document.getElementById("envio_inBolsoTermico");
        this.inHoraPico = document.getElementById("envio_inHoraPico");
        this.inTiempoEntregaMin = document.getElementById("envio_inTiempoEntregaMin");
        this.datosMoto = document.getElementById("envio_datosMoto");
        this.datosBici = document.getElementById("envio_datosBici");
        this.btCancelar = document.getElementById("envio_btCancelar");
        this.btAceptar = document.getElementById("envio_btAceptar");
        const elementoModal = document.getElementById("envio");
        this.modal = new bootstrap.Modal(elementoModal);
        this.inTipoEnvio.addEventListener("change", () => this.actualizarCamposTipoEnvio());
        this.actualizarCamposTipoEnvio();
    }
    actualizarCamposTipoEnvio() {
        const esMoto = this.inTipoEnvio.value === "Moto";
        this.datosMoto.hidden = !esMoto;
        this.datosBici.hidden = esMoto;
    }
    get tipoEnvio() {
        const tipoEnvio = this.inTipoEnvio.value;
        if (tipoEnvio !== "Moto" && tipoEnvio !== "Bici") {
            throw new Error(`Tipo de envío no válido: ${tipoEnvio}`);
        }
        return tipoEnvio;
    }
    get numeroGuia() {
        return this.inNumeroGuia.value.trim();
    }
    get montoPedido() {
        return this.inMontoPedido ? +this.inMontoPedido.value : 0;
    }
    get distancia() {
        return this.inDistancia ? +this.inDistancia.value : 0;
    }
    get bolsoTermico() {
        return this.inBolsoTermico ? this.inBolsoTermico.checked : false;
    }
    get horaPico() {
        return this.inHoraPico ? this.inHoraPico.checked : false;
    }
    get tiempoEntregaMin() {
        return this.inTiempoEntregaMin ? +this.inTiempoEntregaMin.value : 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inTipoEnvio.value = "Moto";
        this.inNumeroGuia.value = "";
        this.inMontoPedido.value = "";
        this.inDistancia.value = "";
        this.inBolsoTermico.checked = false;
        this.inHoraPico.checked = false;
        this.inTiempoEntregaMin.value = "";
        this.actualizarCamposTipoEnvio();
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=vEnvioBoostrap.js.map