# JVM, JDK, JRE

**Dal:** Java Basics
**İlişkili konular:** [Java Collections](java-collections.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

| Kavram | Görevi |
|---|---|
| JVM | Java bytecode'unu çalıştıran virtual machine |
| JDK | Development kit: compiler (`javac`), JVM ve diğer tool'lar |
| JRE | Runtime environment. Modern Java'da genellikle ayrıca kurulmaz |

## Çalışma akışı

```text
.java (source code) → javac (compiler) → .class (bytecode) → JVM → machine code / CPU
```

**Frontend karşılığı:** JVM ≈ V8, JDK ≈ Node + development tool'ları. Benzetmenin tutmadığı yer: Java'da kod çalışmadan önce ayrı bir compile adımıyla bytecode'a dönüşür.

JVM uygulamanın runtime environment'ıdır, request akışının (Controller → Service → Repository) bir layer'ı değildir.
