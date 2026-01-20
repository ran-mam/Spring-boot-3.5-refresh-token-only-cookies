package com.backend.app.utils;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.backend.app.modal.User;
import com.backend.app.repo.UserRepo;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner initDatabase(
            UserRepo userRepo,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            if (userRepo.count() == 0) {

                // Admin user
                User admin = User.builder()
                        .username("admin")
                        .email("admin@example.com")
                        .password(passwordEncoder.encode("admin123"))
                        .roles(List.of("ROLE_ADMIN", "ROLE_USER"))
                        .enabled(true)
                        .build();

                // Normal user
                User user = User.builder()
                        .username("user")
                        .email("user@example.com")
                        .password(passwordEncoder.encode("user123"))
                        .roles(List.of("ROLE_USER"))
                        .enabled(true)
                        .build();

                userRepo.save(admin);
                userRepo.save(user);

                System.out.println("✅ Default users created");
            }
        };
    }
}
