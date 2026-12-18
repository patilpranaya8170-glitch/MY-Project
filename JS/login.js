document.getElementById('loginform').addEventListener('submit',)
function (e)
{
    e.preventDefault (); // prevent  form submission

    // Get input values
    const username =
document.getElementById( 'username').value.trim();
const password =
document.getElementById('password').value.trim();

        //Error display elements
        const usernameError = document.getElementById('usernameerror');
         const passwordError  = document.getElementById('passworderror');
            
         
         //Reset error
         usernameError.textContent ='';
         passwordError.textContent ='';


         //validation flages
         let isValid =true;

         // --- Username Vlidation ---
         if(username ==='')
         {
            usernameError.textContent ='Username is required.';
            isValid=false;

         } else if ( username.length <3) {
             usernameError.textContent = ' Username must be at lest 3 charactersa.'
           isValid = false;
         } else if (username.length >15) {
             usernameError.textContent = 'Username cannot exceed 15 characters.';
             isValid = false;
          } else if (!/^[a-zA-zO-9]+$/.test(username)) {
            usernameError.textContent = 'Username must be alphanueric only.';
            isValid = false;
          } 


          //----Password Validation ----
          if ( password ==='')
          {
             passwordError.textContent =' Password is required.';
             isValid= false;
          } else if (password.length <6){
            passwordError.textContent = 'password must be at least 6characters.';
            isValid= false;
          } else if (password.length >20){
            passwordError.textContent= 'password cannot exceed 20 characters.';
            isValid = false;
          } else if (!/[A-Z]/.test(password)){
            passwordError.textContent= 'Password must be contain at least one uppercase.';
            isValid = false;
          } else if (!/[a-z]/.test(password)){
            passwordError.textContent ='password must be content at least one lowercase.';
            isValid = false;
          } else if (!/[0-9]/.test(password)){
            passwordError.textContent = 'password must be contian at lest one digit.';
            isValid = false;
          } else if (/\s/.test(password)){
            passwordError.textContent= ' password cannot contain spaces.';
            isValid = false;

          }

          //----Final CHECK ---
          if (isValid)
            {
                alert('Login Successful! ');

            }
          

        }
      