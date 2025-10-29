const login = () => {
  let username = prompt('Напиши логин:')
  let password = prompt('напиши пароль:')

  switch(true){
    case username === 'admin' && password === '12345':
        alert('Добро пожаловать, админ!');
        break;
    case username === 'guest':
        alert('Добро пожаловать, гость!');
        break;
    default:
        alert('Имя логин или пароль не верен');
        break;    
  }
}
login();