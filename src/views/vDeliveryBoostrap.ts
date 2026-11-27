import { iDelivery } from "../interfaces/iDelivery.js";

export default class Cl_vDeliveryBootstrap implements iDelivery {
    private lbltotalEnviosPorMotos: HTMLElement;
    private lbltotalEnviosPorBicis: HTMLElement;
    private lblpromedioCostoDeEnvios: HTMLElement;
    private lblpromedioTiempoEntregaBici: HTMLElement;
    private lblpromedioTiempo: HTMLElement;
    private listaGuias: HTMLTableSectionElement;
    private btNuevoEnvio: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("app-bootstrap") as HTMLElement;
        this.btNuevoEnvio = document.getElementById("body_btNuevoEnvio") as HTMLButtonElement;
        this.lbltotalEnviosPorMotos = document.getElementById("body_lbltotalEnviosPorMotos") as HTMLElement;
        this.lbltotalEnviosPorBicis = document.getElementById("body_lbltotalEnviosPorBicis") as HTMLElement;
        this.lblpromedioCostoDeEnvios = document.getElementById("body_lblpromedioCostoDeEnvios") as HTMLElement;
        this.lblpromedioTiempoEntregaBici = document.getElementById("body_lblpromedioTiempoEntregaBici") as HTMLElement;
        this.lblpromedioTiempo = document.getElementById("body_lblpromedioTiempo") as HTMLElement;
        this.listaGuias = document.getElementById("body_listaGuias") as HTMLTableSectionElement;
    }
    onNuevoEnvio(callback: () => void): void {
        this.btNuevoEnvio.onclick = callback;
    }
    reportar({
        numeroGuia,
        montoPedido,
        tiempoEstimado,
        totalEnviosPorMotos,
        totalEnviosPorBicis,
        promedioCostoDeEnvios,
        promedioTiempoEntregaBici,
        promedioTiempo,
    }: {
        numeroGuia: string;
        montoPedido: number;
        tiempoEstimado: number;
        totalEnviosPorMotos: number;
        totalEnviosPorBicis: number;
        promedioCostoDeEnvios: number;
        promedioTiempoEntregaBici: number;
        promedioTiempo: number;

    }): void {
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
