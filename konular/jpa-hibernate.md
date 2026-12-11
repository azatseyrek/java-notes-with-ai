# JPA, Hibernate, Spring Data JPA, ORM

**Dal:** Data Access
**İlişkili konular:** [Repository](repository.md), [Entity Relationships](entity-relationships.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

| Kavram | Görevi |
|---|---|
| ORM | Object Relational Mapping: Java object'leri ile table'ları map eder |
| JPA | ORM specification'ı (kurallar) |
| Hibernate | JPA'yı implement eden ORM |
| Spring Data JPA | Repository layer'ını kolaylaştıran Spring module'ü |

```text
userRepository.save(user)
  → Spring Data JPA → Hibernate → SQL → Database
```

**Frontend karşılığı:** Hibernate ≈ TypeORM / Prisma. JPA ise tek bir library değil, uyulan specification'dır.

## Entity

```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue
    private Long id;

    private String name;
}
```

| Java | Database |
|---|---|
| `User` class'ı | `users` table'ı |
| `id` | `id` |
| `name` | `name` |

**Dikkat (ChatGPT notuna ek):** `user`, PostgreSQL'de reserved keyword'dür. `@Table(name = "users")` yazmazsan table oluşturma hata verebilir.

JPA Entity'lerde no-args constructor gerekir: [Lombok](lombok.md) `@NoArgsConstructor`.
