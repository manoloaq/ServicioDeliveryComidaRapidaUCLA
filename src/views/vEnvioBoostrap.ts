import { iEnvio } from "../interfaces/iEnvio.js";
declare var bootstrap: any;

export default class vEnvioBootstrap implements iEnvio {
    private inTipoEnvio: HTMLSelectElement;
    private inNumeroGuia: HTMLInputElement;
    private inMontoPedido: HTMLInputElement;
    private inDistancia: HTMLInputElement;
    private inBolsoTermico: HTMLInputElement;
    private inHoraPico: HTMLInputElement;
    private inTiempoEntregaMin: HTMLInputElement;
    private datosMoto: HTMLElement;
    private datosBici: HTMLElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;
    private modal: any;

    constructor() {
        this.inTipoEnvio = document.getElementById("envio_tipoEnvio") as HTMLSelectElement;
        this.inNumeroGuia = document.getElementById("envio_inNumeroGuia") as HTMLInputElement;
        this.inMontoPedido = document.getElementById("envio_inMontoPedido") as HTMLInputElement;
        this.inDistancia = document.getElementById("envio_inDistancia") as HTMLInputElement;
        this.inBolsoTermico = document.getElementById("envio_inBolsoTermico") as HTMLInputElement;
        this.inHoraPico = document.getElementById("envio_inHoraPico") as HTMLInputElement;
        this.inTiempoEntregaMin = document.getElementById("envio_inTiempoEntregaMin") as HTMLInputElement;
        this.datosMoto = document.getElementById("envio_datosMoto") as HTMLElement;
        this.datosBici = document.getElementById("envio_datosBici") as HTMLElement;
        this.btCancelar = document.getElementById("envio_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("envio_btAceptar") as HTMLButtonElement;
        const elementoModal = document.getElementById("envio");
        this.modal = new bootstrap.Modal(elementoModal);
        this.inTipoEnvio.addEventListener("change", () => this.actualizarCamposTipoEnvio());
        this.actualizarCamposTipoEnvio();
    }
    private actualizarCamposTipoEnvio(): void {
        const esMoto = this.inTipoEnvio.value === "Moto";
        this.datosMoto.hidden = !esMoto;
        this.datosBici.hidden = esMoto;
    }
    get tipoEnvio(): "Moto" | "Bici" {
        const tipoEnvio = this.inTipoEnvio.value;
        if (tipoEnvio !== "Moto" && tipoEnvio !== "Bici") {
            throw new Error(`Tipo de envío no válido: ${tipoEnvio}`);
        }
        return tipoEnvio;
    }
    get numeroGuia(): string {
        return this.inNumeroGuia.value.trim();
    }
    get montoPedido(): number {
        return this.inMontoPedido ? +this.inMontoPedido.value : 0;
    }
    get distancia(): number {
        return this.inDistancia ? +this.inDistancia.value : 0;
    }
    get bolsoTermico(): boolean {
        return this.inBolsoTermico ? this.inBolsoTermico.checked : false;
    }
    get horaPico(): boolean {
        return this.inHoraPico ? this.inHoraPico.checked : false;
    }
    get tiempoEntregaMin(): number {
        return this.inTiempoEntregaMin ? +this.inTiempoEntregaMin.value : 0;
    }
    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }
    mostrar(): void {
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
    ocultar(): void {
        this.modal.hide();
    }
}