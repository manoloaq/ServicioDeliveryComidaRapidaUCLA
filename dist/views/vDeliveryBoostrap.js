export default class Cl_vDeliveryBootstrap {
    lbltotalEnviosPorMotos;
    lbltotalEnviosPorBicis;
    lblpromedioCostoDeEnvios;
    lblpromedioTiempoEntregaBici;
    lblpromedioTiempo;
    listaGuias;
    btNuevoEnvio;
    vista;
    constructor() {
        this.vista = document.getElementById("app-bootstrap");
        this.btNuevoEnvio = document.getElementById("body_btNuevoEnvio");
        this.lbltotalEnviosPorMotos = document.getElementById("body_lbltotalEnviosPorMotos");
        this.lbltotalEnviosPorBicis = document.getElementById("body_lbltotalEnviosPorBicis");
        this.lblpromedioCostoDeEnvios = document.getElementById("body_lblpromedioCostoDeEnvios");
        this.lblpromedioTiempoEntregaBici = document.getElementById("body_lblpromedioTiempoEntregaBici");
        this.lblpromedioTiempo = document.getElementById("body_lblpromedioTiempo");
        this.listaGuias = document.getElementById("body_listaGuias");
    }
    onNuevoEnvio(callback) {
        this.btNuevoEnvio.onclick = callback;
    }
    reportar({ numeroGuia, montoPedido, tiempoEstimado, totalEnviosPorMotos, totalEnviosPorBicis, promedioCostoDeEnvios, promedioTiempoEntregaBici, promedioTiempo, }) {
        const item = document.createElement("tr");
        item.innerHTML = ` <td>${numeroGuia}</td>
        <td class="text-start"> $${montoPedido.toFixed(2)}</td>
        <td class="text-start"> ${tiempoEstimado} min</td> `;
        this.listaGuias.append(item);
        this.lbltotalEnviosPorMotos.innerHTML = `$${totalEnviosPorMotos.toFixed(2)}`;
        this.lbltotalEnviosPorBicis.innerHTML = `$${totalEnviosPorBicis.toFixed(2)}`;
        this.lblpromedioCostoDeEnvios.innerHTML = `$${promedioCostoDeEnvios.toFixed(2)}`;
        this.lblpromedioTiempoEntregaBici.innerHTML = `${promedioTiempoEntregaBici.toFixed(2)} min`;
        this.lblpromedioTiempo.innerHTML = `${promedioTiempo.toFixed(2)} min`;
    }
}
//# sourceMappingURL=vDeliveryBoostrap.js.map