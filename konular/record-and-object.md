# Record, Object ve Instance

**Dal:** Java Basics
**İlişkili konular:** [Java Collections](java-collections.md), [Stream API](stream-api.md)
**Kaynak:** [ChatGPT paylaşımı](https://chatgpt.com/share/6b082b9a-6d2c-83ed-8220-84baeda55d4d) (aktarım: 2026-11-26)

## record nedir?

Veri taşımak için yeni bir **type** tanımlamanın kısa yoludur. Günlük örnek: boş bir kimlik kartı şablonu; her doldurulan kart bir object'tir.

```java
record User(Long id, String name, String password) { }   // type tanımı

User user = new User(1L, "Ali", "ali123");               // object (instance)
```

| Parça | Anlamı |
|---|---|
| `User` | Oluşturduğun type |
| `(Long id, String name, String password)` | Type'ın field'ları |
| `user` | Variable adı |
| `new User(...)` | Bu type'tan yeni object üretir |

`record` sana constructor, accessor method'ları, `equals()`, `hashCode()` ve `toString()` hazır verir. Field'lar `final`'dır, sonradan değişmez.

```java
user.id();         // 1
user.name();       // "Ali"
user.password();   // "ali123"
```

**Dikkat:** `record`'da accessor `name()` şeklindedir. Lombok `@Getter` kullanan class'ta `getName()` olur. `record`, DTO için uygundur ama JPA `@Entity` olarak kullanılamaz.

## JavaScript object = Java object mi?

Kabaca evet. İkisi de tek bir şeyi ve onun verilerini temsil eder.

```javascript
const user = { id: 1, name: "Ali" };     // doğrudan {} ile
```

```java
User user = new User(1L, "Ali", "ali123");   // önce type tanımlı olmalı
```

| JavaScript | Java |
|---|---|
| Object | Class instance / record instance |
| `{ ... }` | `new User(...)` |
| `user.name` | `user.name()` (record) |
| Array | List |
| `number` | `Integer`, `Long`, `Double` |

**Frontend karşılığı:** TypeScript `type User = { id: number; name: string }` tanımına benzer. Benzetmenin tutmadığı yer: Java type'ı runtime'da da vardır ve object yalnızca o type'tan üretilir.
