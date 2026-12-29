package com.example.demo.service;

import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.LoginResponse;
import com.example.demo.model.Usuario;
import com.example.demo.repository.UsuarioRepository;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.util.Base64;
import java.util.Objects;
import java.util.Optional;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Serviço responsável pela validação de credenciais e emissão de token de autenticação.
 */
@Service
public class AuthService {

    private static final String HMAC_SHA256 = "HmacSHA256";
    private static final Base64.Encoder URL_ENCODER = Base64.getUrlEncoder().withoutPadding();

    private final UsuarioRepository usuarioRepository;
    private final String gestoraLogin;
    private final String gestoraEmail;
    private final String gestoraPassword;
    private final String jwtSecret;

    public AuthService(
            UsuarioRepository usuarioRepository,
            @Value("${app.auth.gestora.login:gestora}") String gestoraLogin,
            @Value("${app.auth.gestora.email:gestora@casafamiliapet.com}") String gestoraEmail,
            @Value("${app.auth.gestora.password:123456}") String gestoraPassword,
            @Value("${app.auth.jwt.secret:casa-familia-pet-creche-auth-secret-key-2026}") String jwtSecret) {
        this.usuarioRepository = usuarioRepository;
        this.gestoraLogin = gestoraLogin;
        this.gestoraEmail = gestoraEmail;
        this.gestoraPassword = gestoraPassword;
        this.jwtSecret = jwtSecret;
    }

    /**
     * Autentica um usuário por login, e-mail ou CPF e retorna os dados com token JWT em caso de sucesso.
     */
    public Optional<LoginResponse> autenticar(LoginRequest request) {
        if (request == null) {
            return Optional.empty();
        }

        String identificador = request.resolveIdentificador();
        String senha = request.resolveSenha();
        if (identificador == null || senha == null) {
            return Optional.empty();
        }

        Optional<Usuario> usuarioEncontrado = buscarUsuarioPorIdentificador(identificador);
        if (usuarioEncontrado.isPresent()) {
            Usuario usuario = usuarioEncontrado.get();
            if (Boolean.FALSE.equals(usuario.getAtivo()) || !Objects.equals(usuario.getSenha(), senha)) {
                return Optional.empty();
            }

            String perfil = resolverPerfil(usuario);
            return Optional.of(criarResposta(
                    usuario.getIdUsuario(),
                    usuario.getNome(),
                    usuario.getLogin(),
                    usuario.getEmail(),
                    perfil));
        }

        if (isLoginGestora(identificador) && Objects.equals(gestoraPassword, senha)) {
            return Optional.of(criarResposta(0L, "Gestora", gestoraLogin, gestoraEmail, "GESTORA"));
        }

        return Optional.empty();
    }

    private Optional<Usuario> buscarUsuarioPorIdentificador(String identificador) {
        Optional<Usuario> porLogin = usuarioRepository.findByLoginIgnoreCase(identificador);
        if (porLogin.isPresent()) {
            return porLogin;
        }

        Optional<Usuario> porEmail = usuarioRepository.findByEmailIgnoreCase(identificador);
        if (porEmail.isPresent()) {
            return porEmail;
        }

        Optional<Usuario> porCpf = usuarioRepository.findByCpf(identificador);
        if (porCpf.isPresent()) {
            return porCpf;
        }

        String apenasDigitos = identificador.replaceAll("\\D", "");
        if (!apenasDigitos.isEmpty() && !apenasDigitos.equals(identificador)) {
            return usuarioRepository.findByCpf(apenasDigitos);
        }

        return Optional.empty();
    }

    private String resolverPerfil(Usuario usuario) {
        if (usuario.getPerfil() != null && !usuario.getPerfil().isBlank()) {
            return usuario.getPerfil().trim().toUpperCase();
        }
        if (isLoginGestora(usuario.getLogin()) || isLoginGestora(usuario.getEmail())) {
            return "GESTORA";
        }
        return "TUTOR";
    }

    private boolean isLoginGestora(String identificador) {
        return identificador != null
                && (identificador.equalsIgnoreCase(gestoraLogin) || identificador.equalsIgnoreCase(gestoraEmail));
    }

    private LoginResponse criarResposta(Long id, String nome, String login, String email, String perfil) {
        String subject = (login != null && !login.isBlank()) ? login : email;
        String token = gerarTokenJwt(id, nome, subject, email, perfil);
        return new LoginResponse(id, nome, login, email, perfil, perfil, token);
    }

    private String gerarTokenJwt(Long id, String nome, String subject, String email, String perfil) {
        long issuedAt = Instant.now().getEpochSecond();
        long expiresAt = issuedAt + 28800L;

        String headerJson = "{\"alg\":\"HS256\",\"typ\":\"JWT\"}";
        String payloadJson = String.format(
                "{\"sub\":\"%s\",\"id\":%d,\"nome\":\"%s\",\"email\":\"%s\",\"perfil\":\"%s\",\"role\":\"%s\",\"iat\":%d,\"exp\":%d}",
                escapeJson(subject),
                id != null ? id : 0L,
                escapeJson(nome),
                escapeJson(email),
                escapeJson(perfil),
                escapeJson(perfil),
                issuedAt,
                expiresAt);

        String headerEncoded = URL_ENCODER.encodeToString(headerJson.getBytes(StandardCharsets.UTF_8));
        String payloadEncoded = URL_ENCODER.encodeToString(payloadJson.getBytes(StandardCharsets.UTF_8));
        String unsignedToken = headerEncoded + "." + payloadEncoded;
        String signatureEncoded = assinarHmacSha256(unsignedToken);

        return unsignedToken + "." + signatureEncoded;
    }

    private String assinarHmacSha256(String data) {
        try {
            Mac mac = Mac.getInstance(HMAC_SHA256);
            SecretKeySpec secretKey = new SecretKeySpec(jwtSecret.getBytes(StandardCharsets.UTF_8), HMAC_SHA256);
            mac.init(secretKey);
            byte[] signature = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return URL_ENCODER.encodeToString(signature);
        } catch (NoSuchAlgorithmException | InvalidKeyException ex) {
            throw new IllegalStateException("Erro ao assinar token de autenticação", ex);
        }
    }

    private static String escapeJson(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
