export function safeAlert(message) {
    // Remove any existing alert
    const old = document.getElementById('safe-alert');
    if (old) old.remove();

    // Create alert box
    const box = document.createElement('div');
    box.id = 'safe-alert';
    box.textContent = message;

    Object.assign(box.style, {
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#222',
        color: '#fff',
        padding: '10px 20px',
        borderRadius: '8px',
        boxShadow: '0 0 8px rgba(0,0,0,0.3)',
        zIndex: 9999,
        fontFamily: 'sans-serif',
        transition: 'opacity 0.3s ease',
        opacity: '1',
    });

    document.body.appendChild(box);

    // Auto hide after 2 seconds
    setTimeout(() => {
        box.style.opacity = '0';
        setTimeout(() => box.remove(), 300);
    }, 2000);
}