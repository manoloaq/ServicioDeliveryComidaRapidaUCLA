export default class vEnvioPlain {
    tipoEnvio = "Moto";
    selectTipoEnvio;
    vista;
    inNumeroGuia;
    inMontoPedido;
    inDistancia;
    inBolsoTermico;
    inHoraPico;
    inTiempoEntregaMin;
    btCancelar;
    btAceptar;
    constructor() {
        this.vista = document.getElementById("envio");
        this.selectTipoEnvio = document.getElementById("envio_tipoEnvio");
        this.inNumeroGuia = document.getElementById("envio_inNumeroGuia");
        this.inMontoPedido = document.getElementById("envio_inMontoPedido");
        this.inDistancia = document.getElementById("envio_inDistancia");
        this.inBolsoTermico = document.getElementById("envio_inBolsoTermico");
        this.inHoraPico = document.getElementById("envio_inHoraPico");
        this.inTiempoEntregaMin = document.getElementById("envio_inTiempoEntregaMin");
        this.btCancelar = document.getElementById("envio_btCancelar");
        this.btAceptar = document.getElementById("envio_btAceptar");
        this.selectTipoEnvio.onchange = () => this.actualizarTipoEnvio();
    }
    actualizarTipoEnvio() {
        this.tipoEnvio = this.selectTipoEnvio.value === "Bici" ? "Bici" : "Moto";
        const datosMoto = document.getElementById("envio_datosMoto");
        const datosBici = document.getElementById("envio_datosBici");
        if (datosMoto)
            datosMoto.hidden = this.tipoEnvio !== "Moto";
        if (datosBici)
            datosBici.hidden = this.tipoEnvio !== "Bici";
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
        if (this.vista === null)
            return;
        this.inNumeroGuia.value = "";
        this.inMontoPedido.value = "";
        this.inDistancia.value = "";
        this.inBolsoTermico.checked = false;
        this.inHoraPico.checked = false;
        this.inTiempoEntregaMin.value = "";
        this.selectTipoEnvio.value = "Moto";
        this.actualizarTipoEnvio();
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vEnvioPlain.js.map