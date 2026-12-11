# Repository (Spring Data JPA)

**Dal:** Data Access
**İlişkili konular:** [Layered Architecture](layered-architecture.md), [Java Collections](java-collections.md), [JPA and Hibernate](jpa-hibernate.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

## Neden interface?

```java
public interface UserRepository extends JpaRepository<User, Long> {
}
```

- Interface "ne yapılacağını", implementation "nasıl yapılacağını" belirler.
- Implementation'ı Spring Data JPA otomatik oluşturur; CRUD method'larını sen yazmazsın.
- `<User, Long>`: entity type ve primary key type.

## Hazır method'lar

```java
userRepository.findAll();      // List<User>
userRepository.findById(1L);   // Optional<User>: record olmayabilir
userRepository.save(user);
userRepository.deleteById(1L);
```

## Neden cast gerekebiliyor?

| Interface | `findAll()` return type |
|---|---|
| `CrudRepository` | `Iterable<T>` |
| `JpaRepository` | `List<T>` |

`List<User>` bekleyen bir method için `JpaRepository` kullanırsan cast gerekmez. Ayrıntı: [Java Collections](java-collections.md).

**Frontend karşılığı:** TypeORM `Repository<User>` benzeri. Benzetmenin tutmadığı yer: TS interface'leri runtime'da yok olur, Java interface'i kalır ve Spring ona implementation üretebilir.
