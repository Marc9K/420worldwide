const deviceTheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyDeviceTheme() {
  document.documentElement.dataset.bsTheme = deviceTheme.matches ? "dark" : "light";
}

applyDeviceTheme();
deviceTheme.addEventListener("change", applyDeviceTheme);
