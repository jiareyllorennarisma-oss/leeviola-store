function openCheckout(productName, price) {
    const modal = document.getElementById('checkout-modal');
    const text = document.getElementById('selected-product-text');
    modal.style.display = 'block';
    text.innerText = `Selected: ${productName} - ₱${price}`;
}

function submitOrder() {
    alert("Thank you for your order at LEEVIOLA! Please upload your GCash payment screenshot or wait for confirmation.");
    document.getElementById('checkout-modal').style.display = 'none';
}

function sendChat() {
    const input = document.getElementById('chat-input');
    const chatBox = document.getElementById('chat-box');
    if (!input.value.trim()) return;

    chatBox.innerHTML += `<p><strong>You:</strong> ${input.value}</p>`;
    const userQuery = input.value.toLowerCase();
    input.value = '';

    setTimeout(() => {
        let reply = "We have amazing sandals, high heels, and doll shoes available! Let us know if you need sizing help.";
        if (userQuery.includes('shipping') || userQuery.includes('deliver')) {
            reply = "We ship nationwide across the Philippines via J&T Express!";
        } else if (userQuery.includes('payment') || userQuery.includes('gcash')) {
            reply = "You can securely pay via GCash using our QR code[cite: 1] or via Xendit gateway integration.";
        }
        chatBox.innerHTML += `<p><strong>Leevi AI:</strong> ${reply}</p>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);
}