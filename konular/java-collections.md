# Java Collections: Array, List, Set, Map, Queue

**Dal:** Java Basics
**İlişkili konular:** [Repository](repository.md), [JVM, JDK, JRE](jvm-jdk-jre.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25) ve ders soruları

## Büyük resim

```text
Iterable
└── Collection
    ├── List   → ArrayList, LinkedList
    ├── Set    → HashSet, LinkedHashSet, TreeSet
    └── Queue
        └── Deque → ArrayDeque, LinkedList

Map (Collection değildir) → HashMap, LinkedHashMap, TreeMap
```

| Tip | Duplicate | Erişim | Ne zaman? | Default seçim | JavaScript |
|---|---|---|---|---|---|
| `List` | Var | Index | Sıralı liste | `ArrayList` | `Array` |
| `Set` | Yok | `contains` | Unique değerler | `HashSet` | `Set` |
| `Map` | Key unique | Key | Key-value eşleme | `HashMap` | `Map` |
| `Queue` / `Deque` | Var | Baş / son | Queue veya stack | `ArrayDeque` | `push` / `shift` |

Solda interface, sağda implementation yazılır:

```java
List<String> names = new ArrayList<>();
```

## Array
Size'ı sabittir. Collections hiyerarşisinde değildir.

```java
int[] numbers = {1, 2, 3};
int first = numbers[0]; // 1
```

## List

```java
List<Integer> numbers = new ArrayList<>();
numbers.add(1);
numbers.add(2);
numbers.get(0);   // 1
numbers.size();   // 2
```

```java
List<User> users = new ArrayList<>();
users.add(new User("Azat"));   // User'da String alan constructor olmalı
users.add(new User("Miran"));
```

**Frontend karşılığı:** JS array'ine en yakını `ArrayList`'tir (`push` ≈ `add`, `arr[0]` ≈ `get(0)`). Java'da element type (`List<User>`) bellidir ve primitive yazılamaz: `int` yerine `Integer`.

## Generic Type: List<User>

`<User>`, list'in yalnızca `User` tutacağını söyler. Buna Generic Type denir.

```java
List<String> names;
List<Integer> numbers;
List<User> users = List.of(
    new User(1L, "Ali", "ali123"),
    new User(2L, "Veli", "veli123")
);
```

**Frontend karşılığı:** `users = [{ name: "Ali" }, { name: "Veli" }]` array'ine karşılık gelir. TypeScript'te `User[]` gibidir; Java'da her element `User` olmak zorundadır.

## forEach nerede kullanılır?

`forEach` Stream'e özel değildir.

```java
users.forEach(user -> System.out.println(user.name()));            // doğrudan list
users.stream().forEach(user -> System.out.println(user.name()));   // stream üzerinden
for (User user : users) { System.out.println(user.name()); }       // klasik loop
```

| Yapı | Java'da forEach | JavaScript'te forEach |
|---|---|---|
| List / Array | `List`'te var, Java array'inde yok | `Array`'de var |
| Set | Var | Var |
| Queue | Var | Yerleşik Queue yok |
| Map | Kendi `forEach((key, value) -> ...)` method'u | Var, sıra `(value, key)` |
| Object | Yok | Yok, `Object.entries()` gerekir |

```java
Arrays.stream(new String[] {"Ali", "Veli"}).forEach(System.out::println);   // Java array için
Map.of(1, "Ali").forEach((id, name) -> System.out.println(id + " " + name));
```

**Dikkat:** Map'te parametre sırası Java'da `(key, value)`, JavaScript'te `(value, key)` şeklindedir.

## users.forEach ve users.stream().forEach farkı

Bu kullanımda çıktı aynıdır.

```java
users.forEach(user -> System.out.println(user.name()));            // doğrudan list
users.stream().forEach(user -> System.out.println(user.name()));   // araya Stream açar
```

| | `users.forEach` | `users.stream().forEach` |
|---|---|---|
| Method nereden gelir | `Iterable` | `Stream` |
| Ek Stream object'i | Yok | Var |
| Sıra | List sırası garanti | Resmi garanti yok (garanti için `forEachOrdered`) |
| Araya `filter` / `map` | Eklenemez | Eklenebilir |

Günlük örnek: kutudaki dosyaları elinle sırayla okumak ile hiç istasyonu olmayan bir montaj hattı kurup onlardan geçirmek.

**Önemli:** Araya adım koymuyorsan `users.forEach` yaz.

## users.filter neden yok?

`List` üzerinde `filter` ve `map` method'u yoktur; compile olmaz. Bunlar `Stream` method'larıdır.

```java
users.filter(user -> user.id() > 1);   // compile error

List<User> result = users.stream()
    .filter(user -> user.id() > 1)
    .toList();                         // Java 16+
```

| Method | `List` üzerinde | `Stream` üzerinde |
|---|---|---|
| `forEach` | Var | Var |
| `filter` | Yok | Var |
| `map` | Yok | Var |

**Frontend karşılığı:** JavaScript'te `users.filter(...)` doğrudan array üzerinde çalışır. Java'da önce `stream()` açılır.

## Set

```java
Set<String> roles = new HashSet<>();
roles.add("ADMIN");
roles.add("ADMIN");        // eklenmez
roles.contains("ADMIN");   // true
roles.size();              // 1
```

| Implementation | Sıralama |
|---|---|
| `HashSet` | Sıra garantisi yok |
| `LinkedHashSet` | Ekleme sırası |
| `TreeSet` | Sorted |

## Map

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("Azat", 30);
ages.put("Azat", 31);              // aynı key: value güncellenir
ages.get("Azat");                  // 31
ages.getOrDefault("Ali", 0);       // 0

for (Map.Entry<String, Integer> entry : ages.entrySet()) {
    System.out.println(entry.getKey() + " " + entry.getValue());
}
```

`LinkedHashMap` ekleme sırasını korur, `TreeMap` key'e göre sorted tutar.

## Map ve map() farkı

İsimleri benzer, işleri farklıdır.

| | `Map` | `map()` |
|---|---|---|
| Nedir? | Veri yapısı | Stream method'u |
| Günlük örnek | Telefon rehberi: isimle numara bulunur | Boyama istasyonu: her ürün girer, boyanmış çıkar |
| JavaScript | `new Map()` | `array.map()` |

```java
Map<String, String> phoneBook = Map.of("Azat", "555-01");
phoneBook.get("Azat");   // "555-01"

List<String> upper = Stream.of("azat", "miran")
    .map(String::toUpperCase)
    .toList();           // ["AZAT", "MIRAN"]
```

## Queue ve Deque

```java
Queue<String> queue = new ArrayDeque<>();   // FIFO: ilk giren ilk çıkar
queue.offer("a");
queue.offer("b");
queue.poll();   // "a"

Deque<String> stack = new ArrayDeque<>();   // LIFO: son giren ilk çıkar
stack.push("a");
stack.push("b");
stack.pop();    // "b"
```

## Immutable collection

```java
List<Integer> list = List.of(1, 2, 3);
Set<String> set = Set.of("a", "b");
Map<String, Integer> map = Map.of("a", 1);

list.add(4);    // UnsupportedOperationException
```

## equals ve hashCode

**Dikkat:** `HashSet` ve `HashMap`, eşitliği `equals()` ve `hashCode()` ile belirler. Kendi class'ında bunları override etmezsen aynı değerlere sahip iki object farklı sayılır.

```java
record Point(int x, int y) { }   // equals ve hashCode hazır gelir

Set<Point> points = new HashSet<>();
points.add(new Point(1, 2));
points.add(new Point(1, 2));
points.size();   // 1
```

## Stream

Collection üzerinde `filter` / `map` işlemleri için kullanılır. Ayrıntı: [Stream API](stream-api.md).

```java
List<String> adults = users.stream()
    .filter(user -> user.getAge() >= 18)
    .map(User::getName)
    .toList();   // Java 16+
```

**Frontend karşılığı:** `users.filter(...).map(...)`. Benzetmenin tutmadığı yer: stream lazy'dir, `toList()` gibi bir terminal operation olmadan çalışmaz.

## Iterable
Üzerinde for-each ile iterate edilebilen object.

```java
Iterable<User> users = userRepository.findAll();

for (User user : users) {
    System.out.println(user.getName());
}
```

| Özellik | `Iterable` tipi | `List` tipi |
|---|---|---|
| for-each | Var | Var |
| `add()` | Tipte yok | Var |
| `get(0)` | Tipte yok | Var |

**Önemli:** Her List bir Iterable'dır, her Iterable bir List değildir. Bu yüzden `Iterable` değerini doğrudan `List`'e cast etmek güvenli değildir. Repository tarafındaki karşılığı: [Repository](repository.md).

## Yanlış sandıklarım

**Yanlış:** `List` üzerinde doğrudan `users.filter(...)` çağrılabilir. **Doğrusu:** `filter` ve `map` `List`'te yok; önce `users.stream()` açılır, sonra `filter`/`map`, en sonda `collect`/`toList()`. (Soru: 2026-11-26)
