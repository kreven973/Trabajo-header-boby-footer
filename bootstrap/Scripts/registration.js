const registrationForm = document.getElementById("registration-form");
const validationSummary = document.getElementById("validation-summary");
const successMessage = document.getElementById("success-message");
const jornadaFeedback = document.getElementById("jornada-feedback");
const toastMessage = document.getElementById("toast-message");
const registrationToast = bootstrap.Toast.getOrCreateInstance(
    document.getElementById("registrationToast")
);

registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombreCompleto");
    const correo = document.getElementById("correo");
    const numeroDocumento = document.getElementById("numeroDocumento");

    nombre.value = nombre.value.trim().replace(/\s+/g, " ");
    correo.value = correo.value.trim();
    numeroDocumento.value = numeroDocumento.value.trim();

    registrationForm.classList.add("was-validated");
    const jornadaSeleccionada = registrationForm.querySelector('input[name="jornada"]:checked');
    jornadaFeedback.classList.toggle("d-block", !jornadaSeleccionada);

    if (!registrationForm.checkValidity()) {
        validationSummary.classList.remove("d-none");
        successMessage.classList.add("d-none");
        const firstInvalidField = registrationForm.querySelector(":invalid");
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
        return;
    }

    validationSummary.classList.add("d-none");
    successMessage.classList.remove("d-none");
    toastMessage.textContent = "Registro validado correctamente.";
    registrationToast.show();
    successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

registrationForm.addEventListener("reset", () => {
    window.requestAnimationFrame(() => {
        registrationForm.classList.remove("was-validated");
        jornadaFeedback.classList.remove("d-block");
        validationSummary.classList.add("d-none");
        successMessage.classList.add("d-none");
        toastMessage.textContent = "Se limpiaron los campos del formulario.";
        registrationToast.show();
        document.getElementById("nombreCompleto").focus();
    });
});

registrationForm.querySelectorAll('input[name="jornada"]').forEach((radio) => {
    radio.addEventListener("change", () => {
        if (registrationForm.classList.contains("was-validated")) {
            jornadaFeedback.classList.remove("d-block");
        }
    });
});

registrationForm.querySelectorAll("input, select, textarea").forEach((field) => {
    const hideSuccessMessage = () => {
        if (!successMessage.classList.contains("d-none")) {
            successMessage.classList.add("d-none");
        }
    };

    field.addEventListener("input", hideSuccessMessage);
    field.addEventListener("change", hideSuccessMessage);
});
