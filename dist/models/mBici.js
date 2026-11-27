// CLASE MENOR DERIVADA — mBici.ts
import { mEnvio } from "./mEnvio.js";
export class mBici extends mEnvio {
    _bolsoTermico = false;
    _horaPico = false;
    _tiempoEntregaMin = 0;
    constructor({ numeroGuia, montoPedido, bolsoTermico, horaPico, tiempoEntregaMin, }) {
        super({ numeroGuia, montoPedido });
        this._bolsoTermico = bolsoTermico;
        this._horaPico = horaPico;
        this._tiempoEntregaMin = tiempoEntregaMin;
    }
    set bolsoTermico(value) {
        this._bolsoTermico = value;
    }
    get bolsoTermico() {
        return this._bolsoTermico;
    }
    set horaPico(value) {
        this._horaPico = value;
    }
    get horaPico() {
        return this._horaPico;
    }
    set tiempoEntregaMin(value) {
        this._tiempoEntregaMin = value;
    }
    get tiempoEntregaMin() {
        return this._tiempoEntregaMin;
    }
    calcularCostoEnvioDeGuia() {
        return this.costoEnvioDeGuia
            + (this.bolsoTermico ? 1 : 0)
            + (this.horaPico ? 1.25 : 0);
    }
    tiempoEstimado() {
        return this.tiempoBase + 12
            + (this.horaPico ? 5 : 0)
            + (this.bolsoTermico ? 2 : 0);
    }
}
//# sourceMappingURL=mBici.js.map