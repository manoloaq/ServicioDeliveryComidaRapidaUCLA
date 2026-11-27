export default class vDeliveryPlain {
    vista;
    btNuevoEnvio;
    lbldetalle;
    lbltotalEnviosPorMotos;
    lbltotalEnviosPorBicis;
    lblpromedioCostoDeEnvios;
    lblpromedioTiempoEntregaBici;
    lblpromedioTiempo;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEnvio = document.getElementById("body_btNuevoEnvio");
        this.lbldetalle = document.getElementById("body_lbldetalle");
        this.lbltotalEnviosPorMotos = document.getElementById("body_lbltotalEnviosPorMotos");
        this.lbltotalEnviosPorBicis = document.getElementById("body_lbltotalEnviosPorBicis");
        this.lblpromedioCostoDeEnvios = document.getElementById("body_lblpromedioCostoDeEnvios");
        this.lblpromedioTiempoEntregaBici = document.getElementById("body_lblpromedioTiempoEntregaBici");
        this.lblpromedioTiempo = document.getElementById("body_lblpromedioTiempo");
    }
    onNuevoEnvio(callback) {
        this.btNuevoEnvio.onclick = callback;
    }
    reportar({ numeroGuia, montoPedido, tiempoEstimado, totalEnviosPorMotos, totalEnviosPorBicis, promedioCostoDeEnvios, promedioTiempoEntregaBici, promedioTiempo, }) {
        const item = document.createElement("div");
        item.innerHTML = `Guía ${numeroGuia}: <strong>$${montoPedido.toFixed(2)}</strong> -> <strong>${tiempoEstimado} min</strong>`;
        this.lbldetalle.appendChild(item);
        this.lbltotalEnviosPorMotos.innerHTML = `$${totalEnviosPorMotos.toFixed(2)}`;
        this.lbltotalEnviosPorBicis.innerHTML = `$${totalEnviosPorBicis.toFixed(2)}`;
        this.lblpromedioCostoDeEnvios.innerHTML = `$${promedioCostoDeEnvios.toFixed(2)}`;
        this.lblpromedioTiempoEntregaBici.innerHTML = `${promedioTiempoEntregaBici.toFixed(2)} min`;
        this.lblpromedioTiempo.innerHTML = `${promedioTiempo.toFixed(2)} min`;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vDeliveryPlain.js.map