const usuarios = [
    {
        id: 1,
        nome: 'Sara',
        email: 'sara@email.com',
        senha: '123456',
        expirado: false
    },
    {
        id: 2,
        nome: 'Julio',
        email: 'julio@email.com',
        senha: '112233',
        expirado: true
    }
];

export function fazerLogin(email, senha) {
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email) {
            if (usuarios[i].expirado == true) {
                return 'Renove suas credenciais';
            }

            if (usuarios[i].senha == senha) {
                return 'Login realizado com sucesso';
            }

            return 'Email ou senha inválidos';
        }
    }

    return 'Email ou senha inválidos';
}