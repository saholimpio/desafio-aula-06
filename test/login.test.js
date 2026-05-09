import { fazerLogin } from '../src/login.js';
import assert from 'node:assert';

describe('Testes de Login', function () {

    it('Validar login com sucesso', function () {
        //entradas  e saida
        const email = 'sara@email.com';
        const senha = '123456';
        const retornoEsperado = 'Login realizado com sucesso';

        //função testada
        const retornoDaFuncao = fazerLogin(email, senha);
        //assert
        assert.equal(retornoDaFuncao, retornoEsperado);
    });

    it('Validar credencial expirada', function () {
      
        const email = 'julio@email.com';
        const senha = '112233';
        const retornoEsperado = 'Renove suas credenciais';
        const retornoDaFuncao = fazerLogin(email, senha);        
        assert.equal(retornoDaFuncao, retornoEsperado);
    });

    it('Validar usuário não encontrado', function () {
        
        const email = 'qualquer@email.com';
        const senha = '123456';
        const retornoEsperado = 'Email ou senha inválidos';        
        const retornoDaFuncao = fazerLogin(email, senha);        
        assert.equal(retornoDaFuncao, retornoEsperado);
    });

    it('Validar senha incorreta', function () {
        
        const email = 'sara@email.com';
        const senha = 'senhaerrada';
        const retornoEsperado = 'Email ou senha inválidos';        
        const retornoDaFuncao = fazerLogin(email, senha);        
        assert.equal(retornoDaFuncao, retornoEsperado);
    });

});