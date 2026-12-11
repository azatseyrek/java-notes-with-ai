# Dependency Injection (DI)

**Dal:** Core Spring
**İlişkili konular:** [Lombok](lombok.md), [Layered Architecture](layered-architecture.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

Bir class'ın ihtiyaç duyduğu dependency'nin ona dışarıdan verilmesidir.

| Yöntem | Tercih |
|---|---|
| Constructor | Önerilen |
| Constructor + `@RequiredArgsConstructor` | Önerilen |
| Field (`@Autowired`) | Genellikle kaçınılır |
| Setter (`@Autowired`) | Optional dependency'ler için |

## Constructor injection

```java
private final UserRepository userRepository;

public UserService(UserRepository userRepository) {
    this.userRepository = userRepository;
}
```

## Lombok ile (aynı sonuç)

```java
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
}
```

## Field injection

```java
@Autowired
private UserRepository userRepository;
```

## Setter injection

```java
@Autowired
public void setUserRepository(UserRepository repository) {
    this.userRepository = repository;
}
```

**Frontend karşılığı:** Angular ve NestJS'teki constructor injection ile aynı fikir.
