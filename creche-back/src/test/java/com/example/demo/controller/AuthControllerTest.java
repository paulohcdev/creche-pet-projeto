package com.example.demo.controller;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.matchesPattern;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.example.demo.model.Usuario;
import com.example.demo.repository.UsuarioRepository;
import com.example.demo.service.AuthService;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        AuthService authService = new AuthService(
                usuarioRepository,
                "gestora",
                "gestora@casafamiliapet.com",
                "123456",
                "test-secret-key-for-auth-controller");
        mockMvc = MockMvcBuilders.standaloneSetup(new AuthController(authService)).build();
    }

    @Test
    void deveAutenticarGestoraComPerfilGestora() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .header("Origin", "http://localhost:4200")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"login\":\"gestora\",\"senha\":\"123456\"}"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:4200"))
                .andExpect(jsonPath("$.nome", is("Gestora")))
                .andExpect(jsonPath("$.login", is("gestora")))
                .andExpect(jsonPath("$.email", is("gestora@casafamiliapet.com")))
                .andExpect(jsonPath("$.perfil", is("GESTORA")))
                .andExpect(jsonPath("$.role", is("GESTORA")))
                .andExpect(jsonPath("$.token", matchesPattern("^[^.]+\\.[^.]+\\.[^.]+$")));
    }

    @Test
    void deveAutenticarUsuarioDoBancoPorEmailEPassword() throws Exception {
        Usuario tutor = new Usuario();
        tutor.setIdUsuario(7L);
        tutor.setNome("Maria Silva");
        tutor.setLogin("maria");
        tutor.setEmail("maria@email.com");
        tutor.setSenha("segredo");
        tutor.setPerfil("TUTOR");
        tutor.setAtivo(true);

        when(usuarioRepository.findByLoginIgnoreCase("maria@email.com")).thenReturn(Optional.empty());
        when(usuarioRepository.findByEmailIgnoreCase("maria@email.com")).thenReturn(Optional.of(tutor));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"maria@email.com\",\"password\":\"segredo\",\"extraIgnored\":true}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(7)))
                .andExpect(jsonPath("$.nome", is("Maria Silva")))
                .andExpect(jsonPath("$.email", is("maria@email.com")))
                .andExpect(jsonPath("$.perfil", is("TUTOR")))
                .andExpect(jsonPath("$.role", is("TUTOR")))
                .andExpect(jsonPath("$.token", containsString(".")));
    }

    @Test
    void deveAutenticarPorCpfMesmoComEmailVazioNoPayload() throws Exception {
        Usuario tutor = new Usuario();
        tutor.setIdUsuario(12L);
        tutor.setNome("João Souza");
        tutor.setEmail("joao@email.com");
        tutor.setCpf("12345678900");
        tutor.setSenha("1234");
        tutor.setPerfil("TUTOR");
        tutor.setAtivo(true);

        when(usuarioRepository.findByLoginIgnoreCase("123.456.789-00")).thenReturn(Optional.empty());
        when(usuarioRepository.findByEmailIgnoreCase("123.456.789-00")).thenReturn(Optional.empty());
        when(usuarioRepository.findByCpf("123.456.789-00")).thenReturn(Optional.empty());
        when(usuarioRepository.findByCpf("12345678900")).thenReturn(Optional.of(tutor));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"\",\"cpf\":\"123.456.789-00\",\"senha\":\"1234\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(12)))
                .andExpect(jsonPath("$.perfil", is("TUTOR")));
    }

    @Test
    void deveRetornar401QuandoCredenciaisForemInvalidas() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"login\":\"gestora\",\"senha\":\"errada\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void deveRetornar401QuandoUsuarioEstiverInativo() throws Exception {
        Usuario inativo = new Usuario();
        inativo.setIdUsuario(9L);
        inativo.setNome("Inativo");
        inativo.setEmail("inativo@email.com");
        inativo.setSenha("1234");
        inativo.setPerfil("TUTOR");
        inativo.setAtivo(false);

        when(usuarioRepository.findByLoginIgnoreCase("inativo@email.com")).thenReturn(Optional.empty());
        when(usuarioRepository.findByEmailIgnoreCase("inativo@email.com")).thenReturn(Optional.of(inativo));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"inativo@email.com\",\"senha\":\"1234\"}"))
                .andExpect(status().isUnauthorized());
    }
}
