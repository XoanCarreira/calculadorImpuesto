/**
 * Calcula el importe final con impuestos del 21 % a partir de una cantidad dada
 * @param {number} neto Importe sin impuestos, en euros
 * @param {number} [tasa=21] Tipo impositivo en porcentage
 * @returns {number} Importe final con impuestos
 * @throws {TypeError} Si no es un número
 * @throws {RangeError} Si es un número negativo
 */
function calcularTasa(neto, tasa=21){
    if(typeof neto !== 'number'){
        throw new TypeError('Debe ser un número');
    }
    if(neto < 0){
        throw new RangeError('No puede ser negativo');
    }
    return neto + (neto * tasa)/100;
}