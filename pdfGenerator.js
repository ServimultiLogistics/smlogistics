function generateCotizacionPDF(){
    let cliente=document.getElementById("qcliente").value;
    let origen=document.getElementById("qPaisOrigen").value;
    let destino=document.getElementById("qPaisDestino").value;

    const { jsPDF }=window.jspdf;
    const doc=new jsPDF();

    doc.setFontSize(16);
    doc.text("SERVIMULTI LOGISTICS",40,40);

    doc.text(`Cliente: ${cliente}`,40,70);
    doc.text(`Origen: ${origen}`,40,80);
    doc.text(`Destino: ${destino}`,40,90);

    doc.save("Cotizacion.pdf");
}
