# Uygulama kartları

Format: `## Başlık`, `**Konu:**`, `**Tip:**`, soru, tek satırda `**Cevap:**`, cevap ve kontrol listesi. Başlık kartın kimliğidir, değiştirme.

## HashSet size tahmini
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Output tahmini

```java
record Point(int x) { }
class Dot { int x; Dot(int x) { this.x = x; } }

Set<Point> a = new HashSet<>();
a.add(new Point(1));
a.add(new Point(1));

Set<Dot> b = new HashSet<>();
b.add(new Dot(1));
b.add(new Dot(1));

System.out.println(a.size() + " " + b.size());
```

**Cevap:**

`1 2`

**Kontrol listesi:**
- `record`, `equals` ve `hashCode` metodunu hazır getirir
- `Dot` override etmediği için reference karşılaştırılır

## List.of üzerinde add
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Ne bozulur?

```java
List<Integer> list = List.of(1, 2);
list.add(3);
```

Ne olur? JavaScript'teki `const` array'den farkı ne?

**Cevap:**

Compile olur, runtime'da `UnsupportedOperationException` fırlatır.

**Kontrol listesi:**
- `List.of` immutable list üretir
- `const` yalnızca yeniden atamayı engeller, `push` çalışır

## Map aynı key
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Output tahmini

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("Azat", 30);
ages.put("Azat", 31);
System.out.println(ages.size() + " " + ages.get("Azat"));
```

**Cevap:**

`1 31`

**Kontrol listesi:**
- Key unique'tir
- Aynı key'e `put` value'yu günceller

## Terminal operation olmayan Stream
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Ne bozulur?

```java
Stream.of("a", "b")
      .map(s -> { System.out.println(s); return s; });
```

Konsola ne yazılır, neden?

**Cevap:**

Hiçbir şey yazılmaz.

**Kontrol listesi:**
- Stream lazy'dir
- `toList()` gibi bir terminal operation gerekir
- JavaScript'teki `array.map()` ise hemen çalışır

## Iterable üzerinde get
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Neden?

`Iterable<User> users` değişkeninde `users.get(0)` neden compile olmaz? Gerçekte bir `List` dönmüş olsa bile mi?

**Cevap:**

Compiler değişkenin declared type'ına bakar ve `Iterable` içinde `get` yoktur. Gerçek object `List` olsa da sonuç değişmez.

**Kontrol listesi:**
- Declared type belirleyicidir
- Her `Iterable` bir `List` değildir

## RequiredArgsConstructor parametreleri
**Konu:** [Lombok](konular/lombok.md)
**Tip:** Output tahmini

```java
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private String title;
}
```

Üretilen constructor hangi parametreleri alır?

**Cevap:**

Yalnızca `UserRepository userRepository`.

**Kontrol listesi:**
- `final` ve `@NonNull` field'lar girer
- `title` ikisi de olmadığı için girmez

## Constructor olmayan final field
**Konu:** [Dependency Injection](konular/dependency-injection.md)
**Tip:** Bozuk kodu düzelt

```java
@Service
public class UserService {
    private final UserRepository userRepository;
}
```

**Cevap:**

`final` field initialize edilmediği için compile olmaz. `@RequiredArgsConstructor` ekle veya constructor'ı elle yaz.

**Kontrol listesi:**
- Sorun compile time'da çıkar
- Çözüm constructor injection

## Business rule hangi layer'da
**Konu:** [Layered Architecture](konular/layered-architecture.md)
**Tip:** Neden?

"Tamamlanmış bir Todo düzenlenemez" kuralı Controller, Service, Repository katmanlarından hangisine yazılır? Neden?

**Cevap:**

Service.

**Kontrol listesi:**
- Business logic Service layer'ındadır
- Controller yalnızca HTTP'yi, Repository yalnızca database erişimini yönetir

## PostgreSQL ve User entity
**Konu:** [JPA and Hibernate](konular/jpa-hibernate.md)
**Tip:** Bozuk kodu düzelt

```java
@Entity
public class User {
    @Id
    @GeneratedValue
    private Long id;
}
```

PostgreSQL'de table oluşturulurken neden hata verebilir?

**Cevap:**

`user` reserved keyword'dür. `@Table(name = "users")` ekle.

**Kontrol listesi:**
- Table adı default olarak class adından gelir
- `@Table` ile ad değiştirilir

## Foreign key hangi table'da
**Konu:** [Entity Relationships](konular/entity-relationships.md)
**Tip:** Output tahmini

```java
public class User {
    @OneToOne
    @JoinColumn(name = "address_id")
    private Address address;
}
```

Foreign key hangi table'da oluşur, neyi tutar, owning side hangisi?

**Cevap:**

`users.address_id` column'u `address.id` değerini tutar. Owning side `User`.

**Kontrol listesi:**
- Foreign key `users` table'ında
- `address.id` değerini tutar
- Owning side `User`

## Yalnız inverse side set edilirse
**Konu:** [Entity Relationships](konular/entity-relationships.md)
**Tip:** Ne bozulur?

```java
// User:    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL) Address address;
// Address: @OneToOne @JoinColumn(name = "user_id") User user;

user.setAddress(address);
userRepository.save(user);
```

`address.user_id` ne olur?

**Cevap:**

`null` kalır. Düzeltme: `address.setUser(user);` de çağır.

**Kontrol listesi:**
- Database'e owning side yazılır
- `mappedBy` olan `User` inverse side'dır
- İki object sync tutulmalı

## OneToMany tek başına
**Konu:** [Entity Relationships](konular/entity-relationships.md)
**Tip:** Output tahmini

```java
@OneToMany
private List<Address> addresses;
```

Hibernate relationship'i database'de nasıl tutar? Join table istemiyorsan iki seçeneğin ne?

**Cevap:**

Ayrı bir join table açar. `mappedBy` (bidirectional) veya `@JoinColumn` (unidirectional) kullan.

**Kontrol listesi:**
- Default join table'dır
- `mappedBy` karşı field'ı gösterir
- `@JoinColumn` foreign key'i child table'a koyar

## orphanRemoval olmadan remove
**Konu:** [Cascade and Orphan Removal](konular/cascade-orphan-removal.md)
**Tip:** Ne bozulur?

```java
// @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
user.getAddresses().remove(address); // transaction içinde
```

`address` database'den silinir mi? Silinmesi için ne gerekir?

**Cevap:**

Silinmez. `orphanRemoval = true` gerekir.

**Kontrol listesi:**
- `CascadeType.REMOVE` parent silinince çalışır
- Listeden çıkarma için `orphanRemoval` gerekir

## Stream sonucuna add
**Konu:** [Stream API](konular/stream-api.md)
**Tip:** Ne bozulur?

```java
List<String> names = Stream.of("a").toList();
names.add("b");
```

**Cevap:**

`UnsupportedOperationException` fırlatır.

**Kontrol listesi:**
- `toList()` unmodifiable list döner
- Değiştirilebilir list için `Collectors.toCollection(ArrayList::new)`

## Stream iki kez kullanılırsa
**Konu:** [Stream API](konular/stream-api.md)
**Tip:** Ne bozulur?

```java
Stream<String> names = Stream.of("a", "b");
names.count();
names.count();
```

**Cevap:**

İkinci `count()` çağrısı `IllegalStateException` fırlatır.

**Kontrol listesi:**
- `count()` terminal operation'dır
- Stream tek kullanımlıktır

## record accessor adı
**Konu:** [Record](konular/record-and-object.md)
**Tip:** Bozuk kodu düzelt

```java
record User(Long id, String name) { }

User user = new User(1L, "Ali");
System.out.println(user.getName());
```

**Cevap:**

Compile olmaz. Doğrusu `user.name()`.

**Kontrol listesi:**
- `record` accessor'ı field adıyla aynıdır
- `getName()` üretilmez

## Terminal operation olmayan filter
**Konu:** [Stream API](konular/stream-api.md)
**Tip:** Output tahmini

```java
List.of("Ali", "Veli").stream()
    .filter(name -> { System.out.println(name); return true; });
```

**Cevap:**

Hiçbir şey yazılmaz.

**Kontrol listesi:**
- `filter` intermediate operation'dır
- Terminal operation olmadan pipeline çalışmaz

## Map forEach parametre sırası
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Output tahmini

```java
Map.of(1, "Ali").forEach((a, b) -> System.out.println(a));
```

JavaScript'teki `map.forEach((a, b) => console.log(a))` ile farkı ne?

**Cevap:**

Java `1` yazar (key). JavaScript value yazar.

**Kontrol listesi:**
- Java sırası `(key, value)`
- JavaScript sırası `(value, key)`

## stream ne zaman gerekli
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Neden?

Yalnızca adı "Ali" olan user'ları yazdıracaksın. `users.forEach` yerine `users.stream()` kullanmak neden anlamlı hale gelir?

**Cevap:**

`forEach` öncesine `filter` eklemek için Stream gerekir.

```java
users.stream()
    .filter(user -> user.name().equals("Ali"))
    .forEach(user -> System.out.println(user.name()));
```

**Kontrol listesi:**
- `filter` Stream method'udur
- Sadece dolaşacaksan `users.forEach` yeterli

## List üzerinde filter
**Konu:** [Java Collections](konular/java-collections.md)
**Tip:** Bozuk kodu düzelt

```java
List<User> result = users.filter(user -> user.id() > 1);
```

**Cevap:**

`List` içinde `filter` yoktur.

```java
List<User> result = users.stream()
    .filter(user -> user.id() > 1)
    .toList();
```

**Kontrol listesi:**
- Önce `stream()`
- Sonunda terminal operation ile `List`'e dön
