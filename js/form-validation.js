document.getElementById('contactForm').addEventListener('submit', function(event) 
{
    var fullName = document.getElementsByName('full_name')[0].value;
    var email = document.getElementsByName('e-mail')[0].value;
    var message = document.getElementsByName('txt')[0].value;
    var isValid = true;

    var box_message = document.querySelector('.message');
    var accept = document.getElementById('accept');

    // Validación de campos
    if (fullName === '') 
    {
        isValid = false;
        showError('full-name-error');
    } 
    else 
    {
        hideError('full-name-error');
    }

    if (email === '') 
    {
        isValid = false;
        showError('email-error');
    } 
    else 
    {
        hideError('email-error');
    }

    if (message === '') 
    {
        isValid = false;
        showError('message-error');
    } 
    else 
    {
        hideError('message-error');
    }

    if (!isValid)
    {
        event.preventDefault(); // Evita que el formulario se envíe si hay errores de validación
    } 
    else 
    {
        box_message.style.display = 'grid'; // Mostrar el mensaje de éxito
        event.preventDefault(); 

        accept.onclick = () =>
        {
            box_message.style.display = 'none';
            location.reload();
        }
    }
});

function showError(errorId) 
{
    document.getElementById(errorId).style.display = 'inline'; // Muestra el mensaje de error
}

function hideError(errorId) 
{
    document.getElementById(errorId).style.display = 'none'; // Oculta el mensaje de error
}
