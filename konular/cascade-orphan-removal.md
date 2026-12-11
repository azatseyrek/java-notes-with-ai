# Cascade and Orphan Removal

**Dal:** Data Access
**İlişkili konular:** [Entity Relationships](entity-relationships.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

| Özellik | Görevi |
|---|---|
| Cascade | Parent'taki operation'ı child'a yayar |
| Orphan Removal | Relationship'ten çıkarılan child'ı siler |

## Cascade
`CascadeType.ALL` = `PERSIST`, `MERGE`, `REMOVE`, `REFRESH`, `DETACH`.

```java
@OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
private List<Address> addresses = new ArrayList<>();
```

**Dikkat (ChatGPT notuna ek):** `@OneToMany`'de `mappedBy` veya `@JoinColumn` yazmazsan Hibernate default olarak ayrı bir join table kullanır. İkisinin farkı: [Entity Relationships](entity-relationships.md).

## Orphan removal

```java
@OneToMany(
    mappedBy = "user",
    cascade = CascadeType.ALL,
    orphanRemoval = true
)
private List<Address> addresses = new ArrayList<>();
```

```java
user.getAddresses().remove(address); // transaction sonunda address DB'den silinir
```

- Yalnızca `@OneToMany` ve `@OneToOne`'da vardır.
- Child'ı başka bir parent'a taşımak istediğin relationship'lerde kullanma.

**Frontend karşılığı:** Database'deki `ON DELETE CASCADE`'e benzer, ama JPA cascade database'de değil Hibernate tarafında çalışır.
