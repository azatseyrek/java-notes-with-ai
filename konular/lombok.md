# Lombok Constructor Annotations

**Dal:** Java Basics
**İlişkili konular:** [Dependency Injection](dependency-injection.md), [JPA and Hibernate](jpa-hibernate.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

Lombok, constructor gibi boilerplate kodları otomatik üretir.

| Annotation | Ürettiği constructor | Sık kullanım |
|---|---|---|
| `@NoArgsConstructor` | No-args | JPA Entity |
| `@AllArgsConstructor` | Tüm field'lar | Tüm değerlerle object oluşturma |
| `@RequiredArgsConstructor` | `final` ve `@NonNull` field'lar | Dependency Injection |

```java
@AllArgsConstructor
public class User {
    private Long id;
    private String name;
}
// new User(1L, "Azat")
```

```java
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository; // constructor'a girer
}
```

**Frontend karşılığı:** `@RequiredArgsConstructor`, TypeScript'teki `constructor(private readonly repo: UserRepository) {}` kısayoluna benzer. Farkı: Lombok kodu compile sırasında annotation'dan üretir.
