# Sözlük

| Terim | Tanım | Akılda tut | Konu |
|---|---|---|---|
| `@AllArgsConstructor` | Tüm field'ları parametre alan constructor üretir | `new User(1L, "Azat")` | [Lombok](konular/lombok.md) |
| `ArrayList` | Size'ı büyüyebilen default List implementation'ı | İhtiyaç oldukça uzayan alışveriş listesi | [Collections](konular/java-collections.md) |
| Array | Size'ı baştan belli, sabit yapı | Yumurta kolisi: göz sayısı değişmez | [Collections](konular/java-collections.md) |
| Cascade | Parent'a yapılan operation child'a da uygulanır | Klasörü silince içindeki dosyalar da silinir | [Cascade](konular/cascade-orphan-removal.md) |
| Collection | List, Set ve Queue'nun ortak interface'i: add, remove, size | `List`, `Set` ve `Queue`'nun ortak interface'i: `add`, `remove`, `size`, `contains` | [Collections](konular/java-collections.md) |
| Controller | HTTP request'i alıp response dönen layer | `@GetMapping("/users")`: HTTP isteğini karşılar, işi Service'e verir | [Layered Architecture](konular/layered-architecture.md) |
| Deque | İki ucundan da ekleme ve çıkarma yapılan collection | İki uçtan ekleyip çıkarırsın: `addFirst`, `addLast`, `pollFirst`, `pollLast` | [Collections](konular/java-collections.md) |
| Dependency Injection | Class'ın ihtiyacını kendisi oluşturmaz, dışarıdan alır | `new` ile kendin yaratmazsın, Spring constructor'a verir: `UserService(UserRepository repo)` | [DI](konular/dependency-injection.md) |
| Entity | Database table'ına map edilen Java class'ı. Her object bir row | `@Entity class User` ↔ `users` table'ı; her object bir row | [JPA and Hibernate](konular/jpa-hibernate.md) |
| Foreign Key (FK) | Başka table'daki record'u gösteren column | `address.user_id = 1`: bu address, id'si 1 olan user'a ait | [Entity Relationships](konular/entity-relationships.md) |
| HashMap | Key ile hızlı erişen, sıra garantisi vermeyen Map | Vestiyer: fiş numarasını verirsin, montun direkt gelir | [Collections](konular/java-collections.md) |
| HashSet | Duplicate almayan, sıra garantisi vermeyen Set | `add("a")` iki kez çağrılır, `size()` yine 1; sıra garanti değil | [Collections](konular/java-collections.md) |
| Hibernate | JPA'yı implement eden, object işlemlerini SQL'e çeviren ORM | Tercüman: sen Java konuşursun, database'e SQL söyler | [JPA and Hibernate](konular/jpa-hibernate.md) |
| Inverse side | `mappedBy` yazan side. Foreign key'i yönetmez | `@OneToOne(mappedBy = "user")` | [Entity Relationships](konular/entity-relationships.md) |
| Iterable | for-each ile element'leri tek tek gezilebilen object | `for (User u : users)` ile gezilebilen her şey | [Collections](konular/java-collections.md) |
| Join table | İki table'ın eşleşmelerini tutan üçüncü table | Ders kayıt listesi: her satır bir öğrenci ve ders eşleşmesi | [Entity Relationships](konular/entity-relationships.md) |
| Parent entity | Cascade ile child'ın lifecycle'ını yöneten entity | `Order` parent, `OrderItem` child: child, FK ile parent'a bağlıdır | [Entity Relationships](konular/entity-relationships.md) |
| JDK | Java geliştirme kiti: compiler, JVM ve tool'lar | JRE + `javac` ve tool'lar: kodu derlemek için gerekir | [JVM](konular/jvm-jdk-jre.md) |
| `@JoinColumn` | Foreign key column'unun adını ve hedefini tanımlar | `@JoinColumn(name = "user_id")` | [Entity Relationships](konular/entity-relationships.md) |
| JPA | Java'da ORM için kuralları belirleyen specification | Kuralları (interface, annotation) tanımlar; çalışan kodu Hibernate verir | [JPA and Hibernate](konular/jpa-hibernate.md) |
| `JpaRepository` | Extend edince hazır CRUD method'ları veren interface | `extends JpaRepository<User, Long>` yazınca `save`, `findById`, `findAll` hazır | [Repository](konular/repository.md) |
| JRE | Java uygulamasını çalıştırmak için gereken ortam | Yalnız çalıştırır, derlemez (`javac` yok) | [JVM](konular/jvm-jdk-jre.md) |
| JVM | Bytecode'u çalıştıran virtual machine | Aynı `.class` dosyası Windows'ta da Linux'ta da çalışır | [JVM](konular/jvm-jdk-jre.md) |
| List | Sıralı, index ile erişilen, duplicate kabul eden collection | Playlist: sıra önemli, aynı şarkı iki kez olabilir | [Collections](konular/java-collections.md) |
| Lombok | Boilerplate kodu annotation'dan üreten library | `@Getter` yazarsın, `getName()` compile sırasında üretilir | [Lombok](konular/lombok.md) |
| Map | Her unique key'i bir value'ya bağlayan yapı. Collection'dan türemez | Telefon rehberi: isim (key) ile numarayı (value) bulursun | [Collections](konular/java-collections.md) |
| `map()` | Stream'deki her element'i başka bir değere dönüştüren method | Her element'i dönüştürür, sayı değişmez: `User` → `UserResponse` | [Stream API](konular/stream-api.md) |
| `mappedBy` | Mapping'in karşı side'daki hangi field'da olduğunu söyler | "Kayıt bende değil, karşıdaki field'a bak" notu | [Entity Relationships](konular/entity-relationships.md) |
| `@NoArgsConstructor` | Parametresiz constructor üretir | Boş form: `new User()` | [Lombok](konular/lombok.md) |
| ORM | Java object'leri ile database table'larını eşleştiren teknik | `User` object'i ↔ `users` row'u; SQL'i senin yerine yazar | [JPA and Hibernate](konular/jpa-hibernate.md) |
| Orphan Removal | Parent ile bağı kopan child database'den silinir | Siparişten çıkarılan satır boşta kalmaz, silinir | [Cascade](konular/cascade-orphan-removal.md) |
| Owning side | Foreign key'i yöneten, değişikliği database'e yazılan side | FK column'u kendi table'ında olan taraf; DB'ye yalnız onun değeri yazılır | [Entity Relationships](konular/entity-relationships.md) |
| Primary Key (PK) | Table'daki her record'u unique tanımlayan column | TC kimlik numarası: iki kişide aynısı olmaz | [Entity Relationships](konular/entity-relationships.md) |
| Queue | İlk giren ilk çıkar (FIFO) | Market kasası kuyruğu | [Collections](konular/java-collections.md) |
| Repository | Database okuma ve yazma işini yapan layer | Yalnız DB işi: `save`, `findById`; business logic yok | [Repository](konular/repository.md) |
| `@RequiredArgsConstructor` | `final` ve `@NonNull` field'lar için constructor üretir | Yalnız `final` field'lar için constructor üretir | [Lombok](konular/lombok.md) |
| Service | Business logic'in yazıldığı layer | Business logic burada: kontrol, hesap, kural | [Layered Architecture](konular/layered-architecture.md) |
| Set | Duplicate kabul etmeyen collection | Yoklama listesi: her öğrenci bir kez işaretlenir | [Collections](konular/java-collections.md) |
| Stream | Element'leri adım adım işleyen pipeline. Kaynağı değiştirmez | Montaj hattı: ürünler `filter` ve `map()` istasyonlarından geçer | [Stream API](konular/stream-api.md) |
| Spring Data JPA | Repository implementation'ını senin yerine üreten Spring module'ü | Repository interface'ini yazarsın, implementation'ı ve basit SQL'i o üretir | [JPA and Hibernate](konular/jpa-hibernate.md) |
| `collect()` | Stream'den çıkan element'leri tek bir sonuçta toplayan terminal operation | Hattın sonundaki paketleme: ürünler kutuya girer | [Stream API](konular/stream-api.md) |
| `Collectors.toList()` | `collect()` method'una sonucu List olarak toplamasını söyleyen Collector | `collect`'e sonucun `List` olacağını söyler | [Stream API](konular/stream-api.md) |
| DTO | API'nin aldığı veya döndürdüğü veriyi taşıyan class | `UserResponse(id, name)`: `password` gibi alanları dışarı vermez | [Stream API](konular/stream-api.md) |
| Method reference (`::`) | Var olan bir method'u lambda yerine kısaca gösterme yazımı | `this::toDto` ile `u -> this.toDto(u)` aynı | [Stream API](konular/stream-api.md) |
| Terminal operation | Stream pipeline'ını çalıştırıp sonuç üreten son adım | Hattın start düğmesi: basılmadan ürün ilerlemez | [Stream API](konular/stream-api.md) |
| record | Veri taşıyan type'ı kısa yoldan tanımlar; constructor, accessor, `equals` hazır gelir | `record User(Long id, String name)`: constructor, `name()`, `equals` hazır; field'lar değişmez | [Record](konular/record-and-object.md) |
| Instance | Bir type'tan `new` ile üretilen somut object | Kalıptan çıkan kurabiye: kalıp type, kurabiye instance | [Record](konular/record-and-object.md) |
| Generic Type | Bir yapının hangi type ile çalışacağını `<...>` içinde belirtme | Etiketli kavanoz: `List<User>` yalnızca User alır | [Collections](konular/java-collections.md) |
| Lambda | İsimsiz, kısa function yazımı | `user -> user.name()` | [Stream API](konular/stream-api.md) |
| `forEach()` | Her element için verilen işlemi çalıştırır, sonuç döndürmez | Her element için bir kez çalışır, bir şey döndürmez | [Collections](konular/java-collections.md) |
| `filter()` | Koşula uyan element'leri geçiren intermediate operation | Süzgeç: uymayanlar elenir | [Stream API](konular/stream-api.md) |
