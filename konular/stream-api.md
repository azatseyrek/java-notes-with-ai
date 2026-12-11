# Stream API: map, collect, Collectors

**Dal:** Java Basics
**İlişkili konular:** [Record, Object ve Instance](record-and-object.md), [Java Collections](java-collections.md), [Repository](repository.md), [Layered Architecture](layered-architecture.md)
**Kaynak:** Ders soruları (2026-11-26)

## Kodun tamamı

```java
return userRepository.findAll()          // 1. List<User>
    .stream()                            // 2. Stream<User>
    .map(this::mapToUserResponse)        // 3. Stream<UserResponse>
    .collect(Collectors.toList());       // 4. List<UserResponse>
```

## Stream nedir?

Element'leri adım adım işleyen bir pipeline'dır. Günlük örnek: montaj hattı. Collection depodur, Stream o depodaki ürünleri taşıyan hattır.

- Veri saklamaz, kaynak collection'ı değiştirmez.
- Lazy'dir: terminal operation gelmeden çalışmaz.
- Tek kullanımlıktır.

| Adım | Tip | Örnek |
|---|---|---|
| Kaynak | Stream açar | `stream()` |
| Intermediate operation | Yeni Stream döner | `filter()`, `map()`, `sorted()` |
| Terminal operation | Pipeline'ı çalıştırır, sonuç üretir | `collect()`, `toList()`, `count()` |

## Adım adım: mock data ile (2026-11-26)

### 1. Elimizdeki list

```java
record User(Long id, String name, String password) { }
record UserResponse(Long id, String name) { }

List<User> userList = List.of(
    new User(1L, "Ali", "ali123"),
    new User(2L, "Veli", "veli123"),
    new User(3L, "Mehmet", "mehmet123")
);
```

### 2. stream() sonrası

```java
Stream<User> stream = userList.stream();
System.out.println(stream);   // java.util.stream.ReferencePipeline$Head@... (içerik görünmez)
```

Elde ettiğin yeni bir list değil, element'leri sırayla verecek bir hattır. Henüz hiçbir element işlenmedi.

### 3. map() sonrası

```java
Stream<UserResponse> mapped = userList.stream().map(this::mapToUserResponse);
mapped.forEach(System.out::println);   // içini görmek için terminal operation
```

```text
UserResponse[id=1, name=Ali]
UserResponse[id=2, name=Veli]
UserResponse[id=3, name=Mehmet]
```

| Giren (`User`) | Çıkan (`UserResponse`) |
|---|---|
| 1, Ali, ali123 | 1, Ali |
| 2, Veli, veli123 | 2, Veli |
| 3, Mehmet, mehmet123 | 3, Mehmet |

**Önemli:** `map()` yalnızca gezinmek için değildir, her element'i dönüştürür. Sadece gezinip bir iş yapmak için `forEach()` kullanılır. `map()` sonucu hâlâ Stream'dir.

## Sık karıştırılanlar (2026-11-26)

### stream() deyince yalnızca Ali mi geliyor?
Hayır. List'in **tamamı** hatta hazırlanır. Element'ler terminal operation çalışınca sırayla gelir ve her biri bütün bir `User` object'idir; `password` de içindedir.

```java
users.stream().forEach(user -> {
    System.out.println(user.name());       // Ali, sonra Veli
    System.out.println(user.password());   // ali123, sonra veli123
});
```

```text
tur 1: user = User(1, Ali, ali123)
tur 2: user = User(2, Veli, veli123)
```

### Önce object'i alıp sonra object'in içinde mi geziyoruz?
List'in element'leri üzerinde gezilir. Object'in **içinde gezilmez**; istediğin field'a adıyla erişirsin: `user.name()`.

### Sadece yazdıracaksam stream gerekli mi?
Değil. `users.forEach(...)` yeter. Stream, araya `filter`, `map`, `sorted` gibi adımlar koyacaksan anlamlıdır.

```java
users.stream()
    .filter(user -> user.name().equals("Ali"))   // ele
    .forEach(user -> System.out.println(user.name()));
```

**Frontend karşılığı:** `users.filter(u => u.name === "Ali").forEach(...)`

## map ve method reference

`map()` her element'i başka bir değere dönüştürür. `this::mapToUserResponse`, `user -> this.mapToUserResponse(user)` lambda'sının kısa yazımıdır.

```java
public record UserResponse(Long id, String name) { }

// Burada User, Lombok @Getter kullanan bir class. record olsaydı user.id() yazılırdı.
private UserResponse mapToUserResponse(User user) {
    return new UserResponse(user.getId(), user.getName());
}
```

`UserResponse` bir DTO'dur: entity'yi doğrudan dışarı açmaz, yalnızca göstermek istediğin field'ları döndürür.

## collect ve Collectors.toList

- `collect()`: terminal operation. Hattan çıkan element'leri toplar. Neyin içine toplayacağını parametredeki Collector söyler.
- `Collectors`: hazır Collector üreten static method'ların bulunduğu utility class.
- `Collectors.toList()`: "sonucu `List` olarak topla".

```java
.collect(Collectors.toList());                    // List
.collect(Collectors.toSet());                     // Set
.collect(Collectors.joining(", "));               // tek String (Stream<String> için)
.collect(Collectors.groupingBy(User::getCity));   // Map<String, List<User>>
```

## toList farkı

| Yazım | Java | Dönen list |
|---|---|---|
| `.collect(Collectors.toList())` | 8+ | Mutability garantisi yok (pratikte `ArrayList`) |
| `.toList()` | 16+ | Unmodifiable |

**Dikkat:** Sonuca sonradan `add` yapman gerekiyorsa `.collect(Collectors.toCollection(ArrayList::new))` kullan.

**Frontend karşılığı:** `users.map(mapToUserResponse)`. Benzetmenin tutmadığı yer: JavaScript'te `map` hemen yeni array döner, Java'da önce `stream()` açar, sonunda terminal operation ile toplarsın.
