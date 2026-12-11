# Sözlük

| Terim | Tanım | Akılda tut | Konu |
|---|---|---|---|
| `@AllArgsConstructor` | Tüm field'ları parametre alan constructor üretir | `new User(1L, "Azat")` | [Lombok](konular/lombok.md) |
| `ArrayList` | Size'ı büyüyebilen default List implementation'ı | İhtiyaç oldukça uzayan alışveriş listesi | [Collections](konular/java-collections.md) |
| Array | Size'ı baştan belli, sabit yapı | Yumurta kolisi: göz sayısı değişmez | [Collections](konular/java-collections.md) |
| Cascade | Parent'a yapılan operation child'a da uygulanır | Klasörü silince içindeki dosyalar da silinir | [Cascade](konular/cascade-orphan-removal.md) |
| Collection | List, Set ve Queue'nun ortak interface'i: add, remove, size | Bir kap: içine element koyar, çıkarır, sayarsın | [Collections](konular/java-collections.md) |
| Controller | HTTP request'i alıp response dönen layer | Garson: siparişi alır, mutfağa iletir, tabağı getirir | [Layered Architecture](konular/layered-architecture.md) |
| Deque | İki ucundan da ekleme ve çıkarma yapılan collection | İki kapılı koridor: önden de arkadan da girilip çıkılır | [Collections](konular/java-collections.md) |
| Dependency Injection | Class'ın ihtiyacını kendisi oluşturmaz, dışarıdan alır | Cihaz elektriği kendisi üretmez, prize takılır | [DI](konular/dependency-injection.md) |
| Entity | Database table'ına map edilen Java class'ı. Her object bir row | Boş form şablonu entity, doldurulan her form bir row | [JPA and Hibernate](konular/jpa-hibernate.md) |
| Foreign Key (FK) | Başka table'daki record'u gösteren column | Kargo paketindeki müşteri numarası: kime ait olduğunu gösterir | [Entity Relationships](konular/entity-relationships.md) |
| HashMap | Key ile hızlı erişen, sıra garantisi vermeyen Map | Vestiyer: fiş numarasını verirsin, montun direkt gelir | [Collections](konular/java-collections.md) |
| HashSet | Duplicate almayan, sıra garantisi vermeyen Set | Torbadaki farklı renk bilyeler: sıra yok, aynısından ikinci yok | [Collections](konular/java-collections.md) |
| Hibernate | JPA'yı implement eden, object işlemlerini SQL'e çeviren ORM | Tercüman: sen Java konuşursun, database'e SQL söyler | [JPA and Hibernate](konular/jpa-hibernate.md) |
| Inverse side | `mappedBy` yazan side. Foreign key'i yönetmez | `@OneToOne(mappedBy = "user")` | [Entity Relationships](konular/entity-relationships.md) |
| Iterable | for-each ile element'leri tek tek gezilebilen object | Sayfa sayfa çevirdiğin kitap | [Collections](konular/java-collections.md) |
| Join table | İki table'ın eşleşmelerini tutan üçüncü table | Ders kayıt listesi: her satır bir öğrenci ve ders eşleşmesi | [Entity Relationships](konular/entity-relationships.md) |
| Parent entity | Cascade ile child'ın lifecycle'ını yöneten entity | Sipariş parent, sipariş satırı child: sipariş silinirse satır da gider | [Entity Relationships](konular/entity-relationships.md) |
| JDK | Java geliştirme kiti: compiler, JVM ve tool'lar | Tam donanımlı atölye: hem üretir hem çalıştırırsın | [JVM](konular/jvm-jdk-jre.md) |
| `@JoinColumn` | Foreign key column'unun adını ve hedefini tanımlar | `@JoinColumn(name = "user_id")` | [Entity Relationships](konular/entity-relationships.md) |
| JPA | Java'da ORM için kuralları belirleyen specification | Priz standardı: kuralı koyar, cihazı üretmez | [JPA and Hibernate](konular/jpa-hibernate.md) |
| `JpaRepository` | Extend edince hazır CRUD method'ları veren interface | Hazır alet çantası: `save`, `findById`, `findAll` içinde | [Repository](konular/repository.md) |
| JRE | Java uygulamasını çalıştırmak için gereken ortam | Müzik çalar: parçayı çalar, beste yapmaz | [JVM](konular/jvm-jdk-jre.md) |
| JVM | Bytecode'u çalıştıran virtual machine | Evrensel adaptör: aynı bytecode her işletim sisteminde çalışır | [JVM](konular/jvm-jdk-jre.md) |
| List | Sıralı, index ile erişilen, duplicate kabul eden collection | Playlist: sıra önemli, aynı şarkı iki kez olabilir | [Collections](konular/java-collections.md) |
| Lombok | Boilerplate kodu annotation'dan üreten library | Tekrar eden evrakları senin yerine dolduran asistan | [Lombok](konular/lombok.md) |
| Map | Her unique key'i bir value'ya bağlayan yapı. Collection'dan türemez | Telefon rehberi: isim (key) ile numarayı (value) bulursun | [Collections](konular/java-collections.md) |
| `map()` | Stream'deki her element'i başka bir değere dönüştüren method | Boyama istasyonu: her ürün girer, boyanmış çıkar, sayı değişmez | [Stream API](konular/stream-api.md) |
| `mappedBy` | Mapping'in karşı side'daki hangi field'da olduğunu söyler | "Kayıt bende değil, karşıdaki field'a bak" notu | [Entity Relationships](konular/entity-relationships.md) |
| `@NoArgsConstructor` | Parametresiz constructor üretir | Boş form: `new User()` | [Lombok](konular/lombok.md) |
| ORM | Java object'leri ile database table'larını eşleştiren teknik | İki dil arasında köprü: object bir tarafta, row diğer tarafta | [JPA and Hibernate](konular/jpa-hibernate.md) |
| Orphan Removal | Parent ile bağı kopan child database'den silinir | Siparişten çıkarılan satır boşta kalmaz, silinir | [Cascade](konular/cascade-orphan-removal.md) |
| Owning side | Foreign key'i yöneten, değişikliği database'e yazılan side | İmza yetkisi olan taraf: database yalnızca onun dediğine bakar | [Entity Relationships](konular/entity-relationships.md) |
| Primary Key (PK) | Table'daki her record'u unique tanımlayan column | TC kimlik numarası: iki kişide aynısı olmaz | [Entity Relationships](konular/entity-relationships.md) |
| Queue | İlk giren ilk çıkar (FIFO) | Market kasası kuyruğu | [Collections](konular/java-collections.md) |
| Repository | Database okuma ve yazma işini yapan layer | Depo sorumlusu: malzemeyi getirir ve koyar, yemek yapmaz | [Repository](konular/repository.md) |
| `@RequiredArgsConstructor` | `final` ve `@NonNull` field'lar için constructor üretir | Formdaki zorunlu alanlar: yalnızca onlar istenir | [Lombok](konular/lombok.md) |
| Service | Business logic'in yazıldığı layer | Aşçı: asıl işi o yapar | [Layered Architecture](konular/layered-architecture.md) |
| Set | Duplicate kabul etmeyen collection | Yoklama listesi: her öğrenci bir kez işaretlenir | [Collections](konular/java-collections.md) |
| Stream | Element'leri adım adım işleyen pipeline. Kaynağı değiştirmez | Montaj hattı: ürünler `filter` ve `map()` istasyonlarından geçer | [Stream API](konular/stream-api.md) |
| Spring Data JPA | Repository implementation'ını senin yerine üreten Spring module'ü | Otomatik vites: SQL ve implementation işini o halleder | [JPA and Hibernate](konular/jpa-hibernate.md) |
| `collect()` | Stream'den çıkan element'leri tek bir sonuçta toplayan terminal operation | Hattın sonundaki paketleme: ürünler kutuya girer | [Stream API](konular/stream-api.md) |
| `Collectors.toList()` | `collect()` method'una sonucu List olarak toplamasını söyleyen Collector | Paketleme talimatı: "liste kutusuna koy" | [Stream API](konular/stream-api.md) |
| DTO | API'nin aldığı veya döndürdüğü veriyi taşıyan class | Vitrin: depodaki her şeyi değil, göstereceğini koyarsın | [Stream API](konular/stream-api.md) |
| Method reference (`::`) | Var olan bir method'u lambda yerine kısaca gösterme yazımı | `this::toDto` ile `u -> this.toDto(u)` aynı | [Stream API](konular/stream-api.md) |
| Terminal operation | Stream pipeline'ını çalıştırıp sonuç üreten son adım | Hattın start düğmesi: basılmadan ürün ilerlemez | [Stream API](konular/stream-api.md) |
| record | Veri taşıyan type'ı kısa yoldan tanımlar; constructor, accessor, `equals` hazır gelir | Boş kimlik kartı şablonu: her doldurulan kart bir object | [Record](konular/record-and-object.md) |
| Instance | Bir type'tan `new` ile üretilen somut object | Kalıptan çıkan kurabiye: kalıp type, kurabiye instance | [Record](konular/record-and-object.md) |
| Generic Type | Bir yapının hangi type ile çalışacağını `<...>` içinde belirtme | Etiketli kavanoz: `List<User>` yalnızca User alır | [Collections](konular/java-collections.md) |
| Lambda | İsimsiz, kısa function yazımı | `user -> user.name()` | [Stream API](konular/stream-api.md) |
| `forEach()` | Her element için verilen işlemi çalıştırır, sonuç döndürmez | Yoklama alma: sırayla her isim okunur | [Collections](konular/java-collections.md) |
| `filter()` | Koşula uyan element'leri geçiren intermediate operation | Süzgeç: uymayanlar elenir | [Stream API](konular/stream-api.md) |
