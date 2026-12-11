# Entity Relationships, Foreign Key, Owning Side

**Dal:** Data Access
**İlişkili konular:** [JPA and Hibernate](jpa-hibernate.md), [Cascade and Orphan Removal](cascade-orphan-removal.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

## Relationship type'ları

| Relationship | Cardinality | Örnek | Foreign Key nerede? |
|---|---|---|---|
| OneToOne | 1 – 1 | User – Address | Taraflardan birinde, tasarıma göre |
| OneToMany | 1 – N | User – Addresses | Many tarafında |
| ManyToOne | N – 1 | Addresses – User | Many tarafında |
| ManyToMany | N – N | User – Roles | Join table'da |

## Primary Key ve Foreign Key
- **Primary Key (PK):** record'un kendi table'ındaki unique kimliği.
- **Foreign Key (FK):** başka table'daki record'a reference.

**users**

| id (PK) | name |
|---|---|
| 1 | Azat |
| 2 | Miran |

**address**

| id (PK) | street | user_id (FK) |
|---|---|---|
| 10 | Berlin | 1 |
| 11 | Hamburg | 2 |

`address.user_id`, `users.id` column'una reference verir.

## Owning side ve inverse side
**Owning side**, relationship'in database'e yazılmasını yöneten side'dır; genellikle foreign key'i tutan side'dır. Aşağıda `Address` owning, `User` inverse side.

```java
// Address.java: owning side
@OneToOne
@JoinColumn(name = "user_id")   // foreign key column'unu tanımlar
private User user;
```

```java
// User.java: inverse side
@OneToOne(mappedBy = "user")    // "sahip, karşıdaki user field'ı"
private Address address;
```

- `mappedBy` Java field adıdır, database column adı değildir.
- Bidirectional relationship'te iki object'i de sync tut:

```java
address.setUser(user);     // owning side: database'e yazılan
user.setAddress(address);  // tek başına yeterli değil
```

**Frontend karşılığı:** TypeORM'daki `@JoinColumn` ve relationship'in inverse side'ı aynı mantıkta.

## mappedBy ve @JoinColumn farkı (2026-11-25)

Aynı görevi yapmazlar. Aynı relationship'in iki ayrı tarafında kullanılırlar.

| | `@JoinColumn` | `mappedBy` |
|---|---|---|
| Anlamı | "Foreign key column'u bu" | "Mapping karşı tarafta" |
| Değeri | Database column adı | Karşı class'taki Java field adı |
| Side | Owning side | Inverse side |

## Parent hangisi? (2026-11-25)

```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue
    private Long id;

    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "address_id", referencedColumnName = "id")
    private Address address;
}
```

- **Parent:** `User`. Cascade onun üzerinde, `Address`'in lifecycle'ını o yönetir.
- **Child:** `Address`.
- **Owning side:** `User`. Foreign key `users.address_id`, `address.id` column'una reference verir.
- `referencedColumnName = "id"` default olarak primary key olduğu için yazılmayabilir.

**Önemli:** Parent ile owning side farklı kavramlardır. Parent'ı cascade ve lifecycle, owning side'ı foreign key mapping belirler. Yukarıdaki `users` / `address.user_id` örneğinde `User` parent olabilir ama owning side `Address`'tir.

## @JoinColumn column'u hangi table'da? (2026-11-25)

| Kullanım | Foreign key column'u | İkisi de yazılmazsa |
|---|---|---|
| `@OneToOne`, `@ManyToOne` | Field'ın bulunduğu entity'nin table'ında | Aynı table'da default foreign key column'u |
| `@OneToMany` (unidirectional) | Karşıdaki child entity'nin table'ında | Join table |

**Frontend karşılığı:** Prisma'da `@relation(fields: [addressId], references: [id])` ≈ `@JoinColumn(name, referencedColumnName)`.

## Address'te FK yokken User'a @JoinColumn yazmak (2026-11-25)

`Address` entity'sinde yalnızca kendi `id`'si var. `User` içine `@OneToOne` ile `@JoinColumn(name = "address_id", referencedColumnName = "id")` yazılırsa foreign key `users` table'ında olur ve `address.id` değerini tutar.

**users**

| id (PK) | name | address_id (FK) |
|---|---|---|
| 1 | Azat | 10 |

**address**

| id (PK) | street |
|---|---|
| 10 | Berlin |

- `name`: bu table'da (`users`) açılacak foreign key column'u.
- `referencedColumnName`: hedef table'da (`address`) reference verilen column.

**Dikkat:** Annotation mapping'i tanımlar. Column'un database'de oluşması schema generation'a (`ddl-auto`) veya yazdığın migration'a (Flyway, Liquibase) bağlıdır.

## @JoinColumn neden kullanılır? (2026-11-25)

`@OneToOne` ve `@ManyToOne` onsuz da default isimle (`address_id`) foreign key column'u kullanır. `@JoinColumn` default davranışı kontrol etmek için yazılır.

| Sebep | Kullanım |
|---|---|
| Column adını belirlemek, mevcut schema'ya uymak | `name = "addr_ref"` |
| Primary key dışında unique bir column'a reference vermek | `referencedColumnName = "code"` |
| Foreign key'i zorunlu yapmak | `nullable = false` |
| Aynı değerin tekrarını engellemek | `unique = true` |
| Unidirectional `@OneToMany`'de join table'ı önlemek | `name = "user_id"` |
| Column'u read-only map etmek | `insertable = false, updatable = false` |
| Foreign key constraint'ine isim vermek | `foreignKey = @ForeignKey(name = "fk_user_address")` |
| Owning side'ı kodda açıkça göstermek | `@JoinColumn` |

```java
@ManyToOne
@JoinColumn(name = "user_id", nullable = false)
private User user; // her Address bir User'a bağlı olmak zorunda
```

`nullable` ve `unique` schema generation sırasında uygulanır; migration kullanıyorsan constraint'i migration'da da yazman gerekir.

## Yanlış sandıklarım

**Yanlış:** `mappedBy` ile `@JoinColumn` aynı görevi görür. **Doğrusu:** `@JoinColumn` owning side'da foreign key column'unu tanımlar; `mappedBy` inverse side'da "mapping karşı taraftaki şu field'da" der, column oluşturmaz. (Soru: 2026-11-25)
