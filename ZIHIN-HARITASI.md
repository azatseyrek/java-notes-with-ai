# Zihin Haritası

```mermaid
mindmap
  root((Spring Boot))
    Java Basics
      JVM JDK JRE
      Collections
        Array
        List
        Set
        Map
        Queue
        Iterable
      Record
        Instance
      Stream API
        map()
        collect()
      Lombok
    Core Spring
      Dependency Injection
    Web & REST
      Layered Architecture
        Controller
        Service
        Repository
    Data Access
      Spring Data Repository
      JPA and Hibernate
        ORM
        Entity
      Entity Relationships
        Primary Key and Foreign Key
        Owning Side
      Cascade and Orphan Removal
    Security
    Testing
```

## Konular arası bağlantılar

```mermaid
flowchart LR
  L[Lombok] -->|constructor generate eder| DI[Dependency Injection]
  DI -->|layer'ları bağlar| K[Layered Architecture]
  K --> R[Repository]
  C[Collections] -->|findAll return type| R
  C -->|stream ile işlenir| S[Stream API]
  RE[Record] -->|list element type'ı olur| C
  R --> J[JPA and Hibernate]
  J --> E[Entity Relationships]
  E --> CO[Cascade and Orphan Removal]
```
