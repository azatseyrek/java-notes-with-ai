# Layered Architecture: Controller, Service, Repository

**Dal:** Web & REST
**İlişkili konular:** [Dependency Injection](dependency-injection.md), [Repository](repository.md), [JPA and Hibernate](jpa-hibernate.md)
**Kaynak:** Önceki ChatGPT notları (aktarım: 2026-11-25)

```text
Controller → Service → Repository → Spring Data JPA → Hibernate → Database
```

| Layer | Sorumluluk |
|---|---|
| Controller | HTTP request'leri karşılar |
| Service | Business logic'i yürütür |
| Repository | Database işlemlerini yapar |
| Entity | Database table'ını temsil eder |

## Todo örneği

```java
// Todo.java
@Entity
@Getter
@Setter
@NoArgsConstructor
public class Todo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private boolean completed;
}
```

```java
// TodoRepository.java
public interface TodoRepository extends JpaRepository<Todo, Long> {
}
```

```java
// TodoService.java
@Service
@RequiredArgsConstructor
public class TodoService {
    private final TodoRepository todoRepository;

    public List<Todo> getAll() {
        return todoRepository.findAll();
    }

    public Todo create(Todo todo) {
        return todoRepository.save(todo);
    }
}
```

```java
// TodoController.java
@RestController
@RequestMapping("/todos")
@RequiredArgsConstructor
public class TodoController {
    private final TodoService todoService;

    @GetMapping
    public List<Todo> getAll() {
        return todoService.getAll();
    }

    @PostMapping
    public Todo create(@RequestBody Todo todo) {
        return todoService.create(todo);
    }
}
```

**Frontend karşılığı:** NestJS'teki controller / service / repository ayrımıyla büyük ölçüde aynı. `@RequestBody` ≈ NestJS `@Body()`.
