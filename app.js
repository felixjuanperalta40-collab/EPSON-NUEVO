let ePosDev = null;
let printer = null;
const $ = id => document.getElementById(id);
const statusBox = $("status");
function status(message, kind="") {
  statusBox.textContent = "Estado: " + message;
  statusBox.className = "status " + kind;
}
function sdkReady() {
  return typeof window.epson !== "undefined" && typeof window.epson.ePOSDevice === "function";
}
function setConnected(value) {
  $("connect").disabled = value;
  $("disconnect").disabled = !value;
  $("print").disabled = !value;
  $("test").disabled = !value;
}
$("connect").addEventListener("click", () => {
  const ip = $("ip").value.trim();
  const port = $("port").value;
  const deviceId = $("device").value.trim() || "local_printer";
  if (!/^[0-9a-zA-Z.-]+$/.test(ip)) return status("Escribe una IP o nombre de host válido.", "err");
  if (!sdkReady()) return status("No se encuentra el SDK ePOS de Epson. Descarga el SDK oficial y coloca epos-2.39.0.js en la carpeta assets.", "err");
  status("Conectando a " + ip + ":" + port + "…");
  try {
    ePosDev = new epson.ePOSDevice();
    ePosDev.connect(ip, port, result => {
      if (result !== "OK" && result !== "SSL_CONNECT_OK") {
        status("No se pudo conectar (" + result + "). Revisa IP, puerto, red y configuración ePOS.", "err");
        return;
      }
      const crypto = port === "8043";
      ePosDev.createDevice(deviceId, ePosDev.DEVICE_TYPE_PRINTER,
        { crypto: crypto, buffer: false },
        (deviceObj, retcode) => {
          if (retcode !== "OK") {
            status("No se pudo abrir la impresora: " + retcode, "err");
            return;
          }
          printer = deviceObj;
          printer.timeout = 60000;
          printer.onreceive = res => {
            if (res.success) status("Ticket enviado correctamente.", "ok");
            else status("La impresora rechazó el trabajo. Código: " + (res.code || "desconocido"), "err");
          };
          setConnected(true);
          status("Conectada. Ya puedes imprimir.", "ok");
        });
    });
  } catch (err) {
    status("Error del SDK: " + err.message, "err");
  }
});
$("disconnect").addEventListener("click", () => {
  if (ePosDev && printer) {
    ePosDev.deleteDevice(printer, () => {
      ePosDev.disconnect(); printer = null; ePosDev = null;
      setConnected(false); status("Desconectada.");
    });
  } else {
    setConnected(false); status("Desconectada.");
  }
});
function sendTicket(test=false) {
  if (!printer) return status("Primero conecta la impresora.", "err");
  const title = test ? "PRUEBA DE IMPRESION" : $("business").value.trim();
  const content = test ? "EPSON TM-T20IV-SP\nConexion ePOS Wi-Fi\n\nSi lees este ticket, la prueba funciono.\n" : $("body").value;
  const align = $("align").value;
  try {
    printer.addTextAlign(align === "center" ? printer.ALIGN_CENTER : align === "right" ? printer.ALIGN_RIGHT : printer.ALIGN_LEFT);
    printer.addTextSize(2, 2);
    printer.addTextStyle(false, false, true, printer.COLOR_1);
    printer.addText(title + "\n");
    printer.addTextSize(1, 1);
    printer.addTextStyle(false, false, false, printer.COLOR_1);
    printer.addText("--------------------------------\n");
    printer.addText(content + "\n\n\n");
    if ($("cut").value === "yes") printer.addCut(printer.CUT_FEED);
    printer.send();
    status("Enviando trabajo de impresión…");
  } catch (err) {
    status("Error al preparar el ticket: " + err.message, "err");
  }
}
$("print").addEventListener("click", () => sendTicket(false));
$("test").addEventListener("click", () => sendTicket(true));
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
