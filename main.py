from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from google.cloud import datastore
import uvicorn

app = FastAPI()
datastore_client = datastore.Client()

class Todo(BaseModel):
    id: int
    title: str
    completed: bool

class TodoCreate(BaseModel):
    title: str

def get_todos():
    query = datastore_client.query(kind='Todo')
    todos = []
    for entity in query.fetch():
        todos.append(Todo(id=entity.key.id, title=entity['title'], completed=entity['completed']))
    return todos

@app.post("/todos", response_model=Todo)
def create_todo(todo: TodoCreate):
    key = datastore_client.key('Todo')
    entity = datastore.Entity(key=key)
    entity.update({
        'title': todo.title,
        'completed': False
    })
    datastore_client.put(entity)
    return Todo(id=entity.key.id, title=entity['title'], completed=entity['completed'])

@app.get("/todos", response_model=list[Todo])
def read_todos():
    return get_todos()

@app.delete("/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: int):
    key = datastore_client.key('Todo', todo_id)
    datastore_client.delete(key)
    return

@app.put("/todos/{todo_id}/toggle", response_model=Todo)
def toggle_todo(todo_id: int):
    key = datastore_client.key('Todo', todo_id)
    entity = datastore_client.get(key)
    if not entity:
        raise HTTPException(status_code=404, detail="Todo not found")
    entity['completed'] = not entity['completed']
    datastore_client.put(entity)
    return Todo(id=entity.key.id, title=entity['title'], completed=entity['completed'])

@app.get("/")
async def root():
    return FileResponse('static/index.html')

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8080)
