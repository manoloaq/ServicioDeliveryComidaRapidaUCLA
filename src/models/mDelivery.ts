// CLASE MAYOR — mDelivery.ts
// Acumula y procesa cualquier envio de forma polimórfica (sin arrays).

import { mBici } from "./mBici.js";
import { mEnvio } from "./mEnvio.js";
import { mMoto } from "./mMoto.js";

export default class mDelivery {
    private acEnviosMoto: number = 0;
    private acEnviosBici: number = 0;
    private acEnviosGuia: number = 0;
    private cntTotalEnviosGuia: number = 0;
    private acTiempoEntregaBici: number = 0;
    private cntRegistroBici: number = 0;
    private acTiempoEstimado: number = 0;
    private cntTiempoPromedio: number = 0;

    procesarEnvio(envio: mEnvio): void {
        if (envio instanceof mMoto) {
            this.acEnviosMoto += envio.calcularCostoEnvioDeGuia();
        }
        else if (envio instanceof mBici) {
            this.acEnviosBici += envio.calcularCostoEnvioDeGuia();

        // Nuevo requerimiento Tiempo de Entrega de bicicleta
            this.acTiempoEntregaBici += envio.tiempoEntregaMin;
            this.cntRegistroBici++;
        }
        this.acEnviosGuia += envio.calcularCostoEnvioDeGuia();
        this.cntTotalEnviosGuia++;

        // Nuevo requerimiento Tiempo Estimado (polimorfismo)
        this.acTiempoEstimado += envio.tiempoEstimado();
        this.cntTiempoPromedio++;
    }

    totalEnviosPorMotos(): number {
        return this.acEnviosMoto;
    }
    totalEnviosPorBicis(): number {
        return this.acEnviosBici;
    }
    promedioCostoDeEnvios(): number {
        if (this.cntTotalEnviosGuia > 0)
            return (this.acEnviosGuia / this.cntTotalEnviosGuia);
        return 0;
    }
    // Nuevo requerimiento Tiempo de Entrega de bicicleta
    promedioTiempoEntregaBici(): number {
        if (this.cntRegistroBici > 0)
            return (this.acTiempoEntregaBici / this.cntRegistroBici);
        return 0;
    }
    // Nuevo requerimiento Tiempo Estimado (polimorfismo)
    promedioTiempo(): number {
        if (this.cntTiempoPromedio > 0)
            return (this.acTiempoEstimado / this.cntTiempoPromedio);
        return 0;
    }
}
