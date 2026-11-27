import mDelivery from "../models/mDelivery.js";
export default class cDelivery {
    mDelivery = new mDelivery();
    vDelivery;
    cEnvio;
    constructor(vistaDelivery, controladorEnvio) {
        this.vDelivery = vistaDelivery;
        this.cEnvio = controladorEnvio;
        this.vDelivery.onNuevoEnvio(() => this.procesar1Envio());
    }
    procesar1Envio() {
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
//# sourceMappingURL=cDelivery.js.map