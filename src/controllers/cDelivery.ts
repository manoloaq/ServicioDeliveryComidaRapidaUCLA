import mDelivery from "../models/mDelivery.js";
import { iDelivery } from "../interfaces/iDelivery.js";
import cEnvio from "./cEnvio.js";

export default class cDelivery {
    private mDelivery: mDelivery = new mDelivery();
    private vDelivery: iDelivery;
    private cEnvio: cEnvio;

    constructor(vistaDelivery: iDelivery, controladorEnvio: cEnvio) {
        this.vDelivery = vistaDelivery;
        this.cEnvio = controladorEnvio;
        this.vDelivery.onNuevoEnvio(() => this.procesar1Envio());
    }
    private procesar1Envio() {
        this.cEnvio.solicitarEnvio((envio) => {
            if (envio !== null) {
                this.mDelivery.procesarEnvio(envio);
                this.vDelivery.reportar({
                    numeroGuia: envio.numeroGuia,
                    montoPedido: envio.calcularCostoEnvioDeGuia(),
                    tiempoEstimado: envio.tiempoEstimado(),
                    
                    totalEnviosPorMotos: this.mDelivery.totalEnviosPorMotos(),
                    totalEnviosPorBicis: this.mDelivery.totalEnviosPorBicis(),
                    promedioCostoDeEnvios: this.mDelivery.promedioCostoDeEnvios(),
                    promedioTiempoEntregaBici: this.mDelivery.promedioTiempoEntregaBici(),
                    promedioTiempo: this.mDelivery.promedioTiempo(),
                    
                });
            }
        });
    }
}
