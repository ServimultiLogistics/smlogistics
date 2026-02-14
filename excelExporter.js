function exportCotizacionExcel(){
    let wb=XLSX.utils.book_new();
    let ws=XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([
        ["Campo","Valor"],
        ["Cliente",document.getElementById("qcliente").value],
        ["Origen",document.getElementById("qPaisOrigen").value],
        ["Destino",document.getElementById("qPaisDestino").value]
    ]),"Cotizacion");
    XLSX.writeFile(wb,"cotizacion.xlsx");
}
