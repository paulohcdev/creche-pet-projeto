package com.example.demo.dto;

/**
 * Resposta de autenticação retornada em caso de login bem-sucedido.
 */
public record LoginResponse(
        Long id,
        String nome,
        String login,
        String email,
        String perfil,
        String role,
        String token) {
}
