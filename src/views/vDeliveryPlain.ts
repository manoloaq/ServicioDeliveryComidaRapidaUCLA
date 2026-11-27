import { iDelivery } from "../interfaces/iDelivery.js";

export default class vDeliveryPlain implements iDelivery {
    private vista: HTMLElement | null;
    private btNuevoEnvio: HTMLButtonElement;
    private lbldetalle: HTMLElement;
    private lbltotalEnviosPorMotos: HTMLElement;
    private lbltotalEnviosPorBicis: HTMLElement;
    private lblpromedioCostoDeEnvios: HTMLElement;
    private lblpromedioTiempoEntregaBici: HTMLElement;
    private lblpromedioTiempo: HTMLElement;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEnvio = document.getElementById("body_btNuevoEnvio") as HTMLButtonElement;
        this.lbldetalle = document.getElementById("body_lbldetalle") as HTMLElement;
        this.lbltotalEnviosPorMotos = document.getElementById("body_lbltotalEnviosPorMotos") as HTMLElement;
        this.lbltotalEnviosPorBicis = document.getElementById("body_lbltotalEnviosPorBicis") as HTMLElement;
        this.lblpromedioCostoDeEnvios = document.getElementById("body_lblpromedioCostoDeEnvios") as HTMLElement;
        this.lblpromedioTiempoEntregaBici = document.getElementById("body_lblpromedioTiempoEntregaBici") as HTMLElement;
        this.lblpromedioTiempo = document.getElementById("body_lblpromedioTiempo") as HTMLElement;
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
        const item = document.createElement("div");
        item.innerHTML = `Guía ${numeroGuia}: <strong>$${montoPedido.toFixed(2)}</strong> -> <strong>${tiempoEstimado} min</strong>`;
        this.lbldetalle.appendChild(item);

        this.lbltotalEnviosPorMotos.innerHTML = `$${totalEnviosPorMotos.toFixed(2)}`;
        this.lbltotalEnviosPorBicis.innerHTML = `$${totalEnviosPorBicis.toFixed(2)}`;
        this.lblpromedioCostoDeEnvios.innerHTML = `$${promedioCostoDeEnvios.toFixed(2)}`;
        this.lblpromedioTiempoEntregaBici.innerHTML = `${promedioTiempoEntregaBici.toFixed(2)} min`;
        this.lblpromedioTiempo.innerHTML = `${promedioTiempo.toFixed(2)} min`;
    }
    mostrar(): void {
        if (this.vista === null) return;
        this.vista.hidden = false;
    }
    ocultar(): void {
        if (this.vista === null) return;
        this.vista.hidden = true;
    }
}
