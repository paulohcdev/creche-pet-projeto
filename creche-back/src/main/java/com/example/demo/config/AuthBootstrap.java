package com.example.demo.config;

import com.example.demo.model.Usuario;
import com.example.demo.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

/**
 * Garante a existência do usuário administrativo padrão "gestora" na tabela de usuários.
 */
@Component
public class AuthBootstrap implements ApplicationRunner {

    private final UsuarioRepository usuarioRepository;
    private final String gestoraLogin;
    private final String gestoraEmail;
    private final String gestoraPassword;

    public AuthBootstrap(
            UsuarioRepository usuarioRepository,
            @Value("${app.auth.gestora.login:gestora}") String gestoraLogin,
            @Value("${app.auth.gestora.email:gestora@casafamiliapet.com}") String gestoraEmail,
            @Value("${app.auth.gestora.password:123456}") String gestoraPassword) {
        this.usuarioRepository = usuarioRepository;
        this.gestoraLogin = gestoraLogin;
        this.gestoraEmail = gestoraEmail;
        this.gestoraPassword = gestoraPassword;
    }

    @Override
    public void run(ApplicationArguments args) {
        boolean jaExiste = usuarioRepository.findByLoginIgnoreCase(gestoraLogin).isPresent()
                || usuarioRepository.findByEmailIgnoreCase(gestoraEmail).isPresent();

        if (!jaExiste) {
            Usuario gestora = new Usuario();
            gestora.setNome("Gestora");
            gestora.setLogin(gestoraLogin);
            gestora.setEmail(gestoraEmail);
            gestora.setSenha(gestoraPassword);
            gestora.setPerfil("GESTORA");
            gestora.setAtivo(true);
            usuarioRepository.save(gestora);
        }
    }
}
