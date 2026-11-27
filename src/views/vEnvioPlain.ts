import { iEnvio } from "../interfaces/iEnvio.js";

export default class vEnvioPlain implements iEnvio {
    tipoEnvio: "Moto" | "Bici" = "Moto";
    private selectTipoEnvio: HTMLSelectElement;
    private vista: HTMLElement;
    private inNumeroGuia: HTMLInputElement;
    private inMontoPedido: HTMLInputElement;
    private inDistancia: HTMLInputElement;
    private inBolsoTermico: HTMLInputElement;
    private inHoraPico: HTMLInputElement;
    private inTiempoEntregaMin: HTMLInputElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;

    constructor() {
        this.vista = document.getElementById("envio") as HTMLElement;
        this.selectTipoEnvio = document.getElementById("envio_tipoEnvio") as HTMLSelectElement;
        this.inNumeroGuia = document.getElementById("envio_inNumeroGuia") as HTMLInputElement;
        this.inMontoPedido = document.getElementById("envio_inMontoPedido") as HTMLInputElement;
        this.inDistancia = document.getElementById("envio_inDistancia") as HTMLInputElement;
        this.inBolsoTermico = document.getElementById("envio_inBolsoTermico") as HTMLInputElement;
        this.inHoraPico = document.getElementById("envio_inHoraPico") as HTMLInputElement;
        this.inTiempoEntregaMin = document.getElementById("envio_inTiempoEntregaMin") as HTMLInputElement;
        this.btCancelar = document.getElementById("envio_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("envio_btAceptar") as HTMLButtonElement;
        this.selectTipoEnvio.onchange = () => this.actualizarTipoEnvio();
    }
    private actualizarTipoEnvio(): void {
        this.tipoEnvio = this.selectTipoEnvio.value === "Bici" ? "Bici" : "Moto";
        const datosMoto = document.getElementById("envio_datosMoto");
        const datosBici = document.getElementById("envio_datosBici");
        if (datosMoto) datosMoto.hidden = this.tipoEnvio !== "Moto";
        if (datosBici) datosBici.hidden = this.tipoEnvio !== "Bici";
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
        if (this.vista === null) return;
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
    ocultar(): void {
        if (this.vista === null) return;
        this.vista.hidden = true;
    }
}