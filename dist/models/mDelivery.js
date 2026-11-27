// CLASE MAYOR — mDelivery.ts
// Acumula y procesa cualquier envio de forma polimórfica (sin arrays).
import { mBici } from "./mBici.js";
import { mMoto } from "./mMoto.js";
export default class mDelivery {
    acEnviosMoto = 0;
    acEnviosBici = 0;
    acEnviosGuia = 0;
    cntTotalEnviosGuia = 0;
    acTiempoEntregaBici = 0;
    cntRegistroBici = 0;
    acTiempoEstimado = 0;
    cntTiempoPromedio = 0;
    procesarEnvio(envio) {
        if (envio instanceof mMoto) {
            this.acEnviosMoto += envio.calcularCostoEnvioDeGuia();
        }
        else if (envio instanceof mBici) {
            this.acEnviosBici += envio.calcularCostoEnvioDeGuia();
        }
        this.acEnviosGuia += envio.calcularCostoEnvioDeGuia();
        this.cntTotalEnviosGuia++;
        if (envio instanceof mBici) {
            this.acTiempoEntregaBici += envio.tiempoEntregaMin;
            this.cntRegistroBici++;
        }
        this.acTiempoEstimado += envio.tiempoEstimado();
        this.cntTiempoPromedio++;
    }
    totalEnviosPorMotos() {
        return this.acEnviosMoto;
    }
    totalEnviosPorBicis() {
        return this.acEnviosBici;
    }
    promedioCostoDeEnvios() {
        if (this.cntTotalEnviosGuia > 0)
            return (this.acEnviosGuia / this.cntTotalEnviosGuia);
        return 0;
    }
    promedioTiempoEntregaBici() {
        if (this.cntRegistroBici > 0)
            return (this.acTiempoEntregaBici / this.cntRegistroBici);
        return 0;
    }
    promedioTiempo() {
        if (this.cntTiempoPromedio > 0)
            return (this.acTiempoEstimado / this.cntTiempoPromedio);
        return 0;
    }
}
//# sourceMappingURL=mDelivery.js.map