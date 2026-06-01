function liveUpdate() {
    document.getElementById('outName').innerText = document.getElementById('inName').value || "--- ---";
    document.getElementById('outID').innerText = document.getElementById('inID').value || "--- ---";
    document.getElementById('outPlate').innerText = document.getElementById('inPlate').value || "--- ---";
}

function handleImage(event, targetId) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function() {
            document.getElementById(targetId).src = reader.result;
        }
        reader.readAsDataURL(file);
    }
}

// Function to generate a random specific sticker number
function generateStickerRef() {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let randomPart = '';
    for (let i = 0; i < 6; i++) {
        randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `PSU-2026-${randomPart}`;
}

function handleLicense(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function() {
            const display = document.getElementById('licenseDisplay');
            display.src = reader.result;
            display.style.display = 'block';
            
            // Generate and update the Unique Sticker Number
            const newRef = generateStickerRef();
            document.getElementById('outRef').innerText = newRef;

            // Update Sticker status and visuals
            document.getElementById('outStatus').innerText = "LICENSED DRIVER";
            document.getElementById('outStatus').style.color = "#000000";
            document.getElementById('vBadge').style.display = 'block';
            
            // Activate Download Button
            const btn = document.getElementById('genBtn');
            btn.classList.add('btn-active');
            btn.innerText = "Download Sticker " + newRef;
        }
        reader.readAsDataURL(file);
    }
}