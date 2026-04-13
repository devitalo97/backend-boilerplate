import type { ToDoData } from "@/core/domain/to-do/to-do.entity.js";
import { Repository } from "../@shared/repository.js";

class ToDoRepository extends Repository<ToDoData> {}

export { ToDoRepository };
