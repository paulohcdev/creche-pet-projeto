package com.example.demo.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 * Payload de entrada para autenticação, aceitando variações comuns de nomes de campos.
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class LoginRequest {

    private String login;
    private String email;
    private String cpf;
    private String username;
    private String usuario;
    private String identificador;
    private String senha;
    private String password;

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCpf() {
        return cpf;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getUsuario() {
        return usuario;
    }

    public void setUsuario(String usuario) {
        this.usuario = usuario;
    }

    public String getIdentificador() {
        return identificador;
    }

    public void setIdentificador(String identificador) {
        this.identificador = identificador;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    /**
     * Retorna o primeiro identificador não vazio informado no payload.
     */
    public String resolveIdentificador() {
        return firstNonBlank(login, email, cpf, username, usuario, identificador);
    }

    /**
     * Retorna a senha informada no payload, aceitando "senha" ou "password".
     */
    public String resolveSenha() {
        return firstNonBlank(senha, password);
    }

    private static String firstNonBlank(String... candidates) {
        for (String candidate : candidates) {
            if (candidate != null && !candidate.isBlank()) {
                return candidate.trim();
            }
        }
        return null;
    }
}
