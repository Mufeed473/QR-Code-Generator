function generateQR() {
    let input = document.getElementById("qrText").value.trim();
    let qrImage = document.getElementById("qrImage");
    let message = document.getElementById("message");

    if (input === "") {
        message.textContent = "Please type something first.";
        message.style.color = "black";
        return;
    }

    let qrData = input;

    // Check if input is a number (WhatsApp)
    if (/^\d+$/.test(input)) {
        qrData = "https://wa.me/" + input;
        message.textContent = "QR will open WhatsApp chat if available.";
    }
    // Check if input is a link
    else if (input.startsWith("http://") || input.startsWith("https://")) {
        qrData = input;
        message.textContent = "QR will open the link directly.";
    }
    // Normal text
    else {
        message.textContent = "QR generated for text.";
    }

    message.style.color = "#475569";

    qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
        encodeURIComponent(qrData);
}
