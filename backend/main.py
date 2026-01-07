from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Task(BaseModel):
    title: str
    completed: bool = False

tasks = []

@app.get("/tasks")
def get_tasks():
    return tasks

@app.post("/tasks")
def add_task(task: Task):
    tasks.append(task)
    return task

@app.put("/tasks/{index}")
def toggle_task(index: int):
    tasks[index].completed = not tasks[index].completed
    return tasks[index]

@app.delete("/tasks/{index}")
def delete_task(index: int):
    return tasks.pop(index)

# ⭐ AI TASK SUGGESTION (UNIQUE FEATURE)
@app.get("/suggest-task")
def suggest_task():
    ideas = [
        "Revise Python basics",
        "Practice FastAPI CRUD",
        "Build one GenAI mini project",
        "Read about RAG architecture",
        "Improve interview answers"
    ]
    return {"title": random.choice(ideas)}
