import json

DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'General']


def load_tasks(filename='tasks.json'):
    """
    Load tasks from a JSON file.

    Args:
        filename (str): The name of the file to load tasks from

    Returns:
        dict: A dictionary containing tasks organized by day
    """
    try:
        with open(filename, 'r') as f:
            loaded_tasks = json.load(f)
            # Ensure all days exist in the loaded data
            for day in DAYS:
                if day not in loaded_tasks:
                    loaded_tasks[day] = []
            return loaded_tasks
    except FileNotFoundError:
        return {day: [] for day in DAYS}


def save_tasks(tasks, filename='tasks.json'):
    """
    Save tasks to a JSON file.

    Args:
        tasks (dict): Dictionary containing tasks organized by day
        filename (str): The name of the file to save tasks to
    """
    with open(filename, 'w') as f:
        json.dump(tasks, f, indent=4)


def main():
    tasks = load_tasks()

    while True:
        cmd = input("Enter command (add/edit/done/view/save/load/quit): ").strip().lower()

        if cmd == 'quit':
            save_tasks(tasks)
            break

        elif cmd == 'add':
            day = input("Enter day: ").strip().capitalize()
            if day not in DAYS:
                print("Invalid day. Please enter one of: " + ', '.join(DAYS))
                continue
            task_desc = input("Enter task: ").strip()
            tasks[day].append({'task': task_desc, 'status': 'Pending'})

        elif cmd == 'done':
            day = input("Enter day: ").strip().capitalize()
            if day not in DAYS:
                print("Invalid day. Please enter one of: " + ', '.join(DAYS))
                continue
            try:
                idx = int(input("Enter task index: ").strip())
                if 0 <= idx < len(tasks[day]):
                    tasks[day][idx]['status'] = 'Done'
                else:
                    print("Invalid index. Task index out of range.")
            except ValueError:
                print("Invalid index. Please enter a number.")

        elif cmd == 'edit':
            day = input("Enter day: ").strip().capitalize()
            if day not in DAYS:
                print("Invalid day. Please enter one of: " + ', '.join(DAYS))
                continue
            try:
                idx = int(input("Enter task index: ").strip())
                if 0 <= idx < len(tasks[day]):
                    new_desc = input("Enter new task: ").strip()
                    tasks[day][idx]['task'] = new_desc
                else:
                    print("Invalid index. Task index out of range.")
            except ValueError:
                print("Invalid index. Please enter a number.")

        elif cmd == 'view':
            day = input("Enter day (or leave blank to view all): ").strip().capitalize()
            if day == '':
                # View all days
                for d in DAYS:
                    print(f"{d}:")
                    if not tasks[d]:
                        pass  # Just print empty line after day name
                    else:
                        for i, task in enumerate(tasks[d]):
                            print(f"  {i}: {task['task']} - {task['status']}")
            elif day in DAYS:
                print(f"{day}:")
                if not tasks[day]:
                    pass  # Just print empty line after day name
                else:
                    for i, task in enumerate(tasks[day]):
                        print(f"  {i}: {task['task']} - {task['status']}")
            else:
                print("Invalid day. Please enter one of: " + ', '.join(DAYS))

        elif cmd == 'save':
            filename = input("Enter filename (default: tasks.json): ").strip()
            if not filename:
                filename = 'tasks.json'
            save_tasks(tasks, filename)

        elif cmd == 'load':
            filename = input("Enter filename (default: tasks.json): ").strip()
            if not filename:
                filename = 'tasks.json'
            tasks = load_tasks(filename)

        else:
            print("Invalid command. Please enter add, edit, done, view, save, load, or quit.")


if __name__ == "__main__":
    main()
