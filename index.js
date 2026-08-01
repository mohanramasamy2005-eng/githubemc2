document.addEventListener('DOMContentLoaded', () => {
	const root = document.body;

	const container = document.createElement('div');
	container.style.fontFamily = 'Arial, sans-serif';
	container.style.padding = '20px';

	const msg = document.createElement('p');
	msg.id = 'message';
	msg.style.fontSize = '1.25rem';
	msg.style.marginBottom = '12px';
	const originalText = (root.textContent || '').trim();
	msg.textContent = originalText || 'Hello — this text can be updated.';
	container.appendChild(msg);

	const input = document.createElement('input');
	input.type = 'text';
	input.placeholder = 'Enter new message';
	input.style.padding = '6px 8px';
	input.style.marginRight = '8px';
	container.appendChild(input);

	const btn = document.createElement('button');
	btn.textContent = 'Update';
	btn.style.padding = '6px 10px';
	btn.addEventListener('click', () => {
		const v = input.value.trim();
		if (!v) return;
		msg.textContent = `${v} (updated at ${new Date().toLocaleTimeString()})`;
		input.value = '';
	});
	container.appendChild(btn);

	// Clear original body and insert our container
	document.body.innerHTML = '';
	document.body.appendChild(container);
});

// Export a helper for programmatic updates (optional)
function updateMessage(text) {
	const el = document.getElementById('message');
	if (el) el.textContent = `${text} (updated at ${new Date().toLocaleTimeString()})`;
}

window.updateMessage = updateMessage;

