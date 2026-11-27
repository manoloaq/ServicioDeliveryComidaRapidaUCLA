// CLASE MENOR DERIVADA — mBici.ts

import { mEnvio } from "./mEnvio.js";

export class mBici extends mEnvio {
    private _bolsoTermico: boolean = false;
    private _horaPico: boolean = false;
    private _tiempoEntregaMin: number = 0;

    constructor({
        numeroGuia,
        montoPedido,
        bolsoTermico,
        horaPico,
        tiempoEntregaMin,
    }: {
        numeroGuia: string;
        montoPedido: number;
        bolsoTermico: boolean;
        horaPico: boolean;
        tiempoEntregaMin: number;
    }) {
        super({ numeroGuia, montoPedido });
        this._bolsoTermico = bolsoTermico;
        this._horaPico = horaPico;
        this._tiempoEntregaMin = tiempoEntregaMin;
    }
    set bolsoTermico(value: boolean) {
        this._bolsoTermico = value;
    }
    get bolsoTermico(): boolean {
        return this._bolsoTermico;
    }
    set horaPico(value: boolean) {
        this._horaPico = value;
    }
    get horaPico(): boolean {
        return this._horaPico;
    }
    set tiempoEntregaMin(value: number) {
        this._tiempoEntregaMin = value;
    }
    get tiempoEntregaMin(): number {
        return this._tiempoEntregaMin;
    }
    override calcularCostoEnvioDeGuia(): number {
        return this.costoEnvioDeGuia
            + (this.bolsoTermico ? 1 : 0)
            + (this.horaPico ? 1.25 : 0);
    }
    override tiempoEstimado(): number {
        return this.tiempoBase + 12
            + (this.horaPico ? 5 : 0)
            + (this.bolsoTermico ? 2 : 0)
    }
}
