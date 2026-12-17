package com.rozgaarx.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import com.rozgaarx.backend.entity.User;
import com.rozgaarx.backend.entity.enums.Role;
import com.rozgaarx.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class BackendApplication {

	static {
		loadEnv();
		configureDatabaseDialect();
	}

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	/**
	 * Auto-selects the matching Hibernate dialect when SPRING_DATASOURCE_URL
	 * points to PostgreSQL or MySQL and no explicit dialect was configured.
	 */
	private static void configureDatabaseDialect() {
		String dbUrl = System.getProperty(
				"SPRING_DATASOURCE_URL",
				System.getenv("SPRING_DATASOURCE_URL")
		);
		if (dbUrl == null || dbUrl.trim().isEmpty()) {
			return;
		}
		dbUrl = dbUrl.trim();

		// Handle accidental "psql '...'" copy-paste or surrounding quotes from Neon UI
		if (dbUrl.startsWith("psql ")) {
			dbUrl = dbUrl.substring(5).trim();
		}
		if ((dbUrl.startsWith("'") && dbUrl.endsWith("'")) || (dbUrl.startsWith("\"") && dbUrl.endsWith("\""))) {
			if (dbUrl.length() >= 2) {
				dbUrl = dbUrl.substring(1, dbUrl.length() - 1).trim();
			}
		}

		// Convert standard libpq URL (postgresql://user:pass@host/db) into JDBC properties
		if (dbUrl.startsWith("postgresql://") || dbUrl.startsWith("postgres://")) {
			try {
				java.net.URI uri = java.net.URI.create(dbUrl);
				String userInfo = uri.getRawUserInfo();
				if (userInfo != null && userInfo.contains(":")) {
					int sep = userInfo.indexOf(':');
					String user = java.net.URLDecoder.decode(userInfo.substring(0, sep), java.nio.charset.StandardCharsets.UTF_8);
					String pass = java.net.URLDecoder.decode(userInfo.substring(sep + 1), java.nio.charset.StandardCharsets.UTF_8);
					System.setProperty("SPRING_DATASOURCE_USERNAME", user);
					System.setProperty("spring.datasource.username", user);
					System.setProperty("SPRING_DATASOURCE_PASSWORD", pass);
					System.setProperty("spring.datasource.password", pass);
				}
				String portPart = uri.getPort() != -1 ? ":" + uri.getPort() : "";
				String queryPart = uri.getRawQuery() != null ? "?" + uri.getRawQuery() : "";
				dbUrl = "jdbc:postgresql://" + uri.getHost() + portPart + uri.getPath() + queryPart;
				System.out.println("[DB CONFIG] Normalized PostgreSQL JDBC URL for host: " + uri.getHost());
			} catch (Exception e) {
				System.err.println("[DB CONFIG] Failed to parse PostgreSQL URL: " + e.getMessage());
			}
		}

		System.setProperty("SPRING_DATASOURCE_URL", dbUrl);
		System.setProperty("spring.datasource.url", dbUrl);

		String explicitDialect = System.getProperty(
				"SPRING_JPA_DATABASE_PLATFORM",
				System.getenv("SPRING_JPA_DATABASE_PLATFORM")
		);
		if (explicitDialect != null && !explicitDialect.trim().isEmpty()) {
			return;
		}
		if (dbUrl.startsWith("jdbc:postgresql:")) {
			System.setProperty("SPRING_JPA_DATABASE_PLATFORM", "org.hibernate.dialect.PostgreSQLDialect");
			System.setProperty("spring.jpa.database-platform", "org.hibernate.dialect.PostgreSQLDialect");
		} else if (dbUrl.startsWith("jdbc:mysql:")) {
			System.setProperty("SPRING_JPA_DATABASE_PLATFORM", "org.hibernate.dialect.MySQLDialect");
			System.setProperty("spring.jpa.database-platform", "org.hibernate.dialect.MySQLDialect");
		}
	}

	private static void loadEnv() {
		java.io.File envFile = new java.io.File(".env");
		if (!envFile.exists()) {
			envFile = new java.io.File("../.env");
		}
		if (envFile.exists()) {
			try {
				java.util.List<String> lines = java.nio.file.Files.readAllLines(envFile.toPath());
				for (String line : lines) {
					line = line.trim();
					if (line.isEmpty() || line.startsWith("#")) {
						continue;
					}
					int eqIdx = line.indexOf('=');
					if (eqIdx > 0) {
						String key = line.substring(0, eqIdx).trim();
						String value = line.substring(eqIdx + 1).trim();
						// Remove surrounding quotes if present
						if (value.startsWith("\"") && value.endsWith("\"") && value.length() >= 2) {
							value = value.substring(1, value.length() - 1);
						} else if (value.startsWith("'") && value.endsWith("'") && value.length() >= 2) {
							value = value.substring(1, value.length() - 1);
						}
						System.setProperty(key, value);
					}
				}
				System.out.println("[ENV LOADER] Loaded variables from: " + envFile.getAbsolutePath());
			} catch (Exception e) {
				System.err.println("[ENV LOADER] Failed to load .env file: " + e.getMessage());
			}
		} else {
			System.out.println("[ENV LOADER] No .env file found in current directory or parent directory.");
		}
	}


	@Bean
	CommandLineRunner initAdmin(
			UserRepository userRepository, 
			PasswordEncoder encoder,
			@org.springframework.beans.factory.annotation.Value("${ADMIN_EMAIL:${admin.email:admin@rozgaarx.com}}") String adminEmail,
			@org.springframework.beans.factory.annotation.Value("${ADMIN_PASSWORD:${admin.password:}}") String adminPassword
	) {
		return args -> {
			if (adminPassword != null && !adminPassword.trim().isEmpty()) {
				java.util.Optional<User> existingAdmin = userRepository.findByEmail(adminEmail);
				if (existingAdmin.isPresent()) {
					User admin = existingAdmin.get();
					admin.setPassword(encoder.encode(adminPassword.trim()));
					userRepository.save(admin);
					System.out.println("[SECURITY] Admin credentials updated from environment configuration.");
				} else {
					User admin = new User(
							"System Admin",
							"+910000000000",
							adminEmail,
							encoder.encode(adminPassword.trim()),
							Role.ADMIN
					);
					userRepository.save(admin);
					System.out.println("[SECURITY] Admin user initialized securely from environment configuration.");
				}
			}
		};
	}
}
