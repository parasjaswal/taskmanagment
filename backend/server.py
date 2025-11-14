from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============ MODELS ============

class TaskCreate(BaseModel):
    companyName: str = ""
    domainName: str = ""
    hostingNeeded: str = ""
    businessMail: str = ""
    predefinedPages: List[str] = []
    websiteStructure: str = ""
    popup: str = ""
    projectDetails: str = ""
    whatsappNumber: str = ""
    extraNumbers: List[str] = []
    socialMedia: List[str] = []
    paymentGateway: str = ""
    address: str = ""
    bankDetails: str = ""
    websiteEmail: str = ""
    websiteName: str = ""
    websitePhone: str = ""
    websiteDate: str = ""
    serverDetails: str = ""
    status: str = "In Progress"

class Task(TaskCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

class TeamMemberCreate(BaseModel):
    name: str
    role: str
    department: str
    email: str
    phone: str
    skills: List[str] = []
    avatar: str = ""
    color: str = "bg-blue-600"
    status: str = "Available"

class TeamMember(TeamMemberCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)


# ============ TASK ROUTES ============

@api_router.post("/tasks", response_model=Task)
async def create_task(task_data: TaskCreate):
    try:
        task_dict = task_data.dict()
        task_obj = Task(**task_dict)
        task_dict_full = task_obj.dict()
        
        # Convert datetime to string for MongoDB
        task_dict_full['createdAt'] = task_dict_full['createdAt'].isoformat()
        task_dict_full['updatedAt'] = task_dict_full['updatedAt'].isoformat()
        
        await db.tasks.insert_one(task_dict_full)
        return task_obj
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/tasks", response_model=List[Task])
async def get_tasks():
    try:
        tasks = await db.tasks.find().sort("createdAt", -1).to_list(1000)
        return tasks
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/tasks/{task_id}", response_model=Task)
async def get_task(task_id: str):
    try:
        task = await db.tasks.find_one({"id": task_id})
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        return task
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.put("/tasks/{task_id}", response_model=Task)
async def update_task(task_id: str, task_data: TaskCreate):
    try:
        task_dict = task_data.dict()
        task_dict['updatedAt'] = datetime.utcnow().isoformat()
        
        result = await db.tasks.update_one(
            {"id": task_id},
            {"$set": task_dict}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Task not found")
        
        updated_task = await db.tasks.find_one({"id": task_id})
        return updated_task
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/tasks/{task_id}")
async def delete_task(task_id: str):
    try:
        result = await db.tasks.delete_one({"id": task_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Task not found")
        return {"message": "Task deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============ TEAM ROUTES ============

@api_router.post("/team", response_model=TeamMember)
async def create_team_member(member_data: TeamMemberCreate):
    try:
        # Check if email already exists
        existing = await db.team.find_one({"email": member_data.email})
        if existing:
            raise HTTPException(status_code=400, detail="Email already exists")
        
        member_dict = member_data.dict()
        member_obj = TeamMember(**member_dict)
        member_dict_full = member_obj.dict()
        
        # Convert datetime to string for MongoDB
        member_dict_full['createdAt'] = member_dict_full['createdAt'].isoformat()
        member_dict_full['updatedAt'] = member_dict_full['updatedAt'].isoformat()
        
        await db.team.insert_one(member_dict_full)
        return member_obj
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/team", response_model=List[TeamMember])
async def get_team_members():
    try:
        members = await db.team.find().sort("name", 1).to_list(1000)
        return members
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/team/{member_id}", response_model=TeamMember)
async def get_team_member(member_id: str):
    try:
        member = await db.team.find_one({"id": member_id})
        if not member:
            raise HTTPException(status_code=404, detail="Team member not found")
        return member
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.put("/team/{member_id}", response_model=TeamMember)
async def update_team_member(member_id: str, member_data: TeamMemberCreate):
    try:
        member_dict = member_data.dict()
        member_dict['updatedAt'] = datetime.utcnow().isoformat()
        
        result = await db.team.update_one(
            {"id": member_id},
            {"$set": member_dict}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Team member not found")
        
        updated_member = await db.team.find_one({"id": member_id})
        return updated_member
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/team/{member_id}")
async def delete_team_member(member_id: str):
    try:
        result = await db.team.delete_one({"id": member_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Team member not found")
        return {"message": "Team member deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============ REPORT ROUTES ============

@api_router.get("/reports/stats")
async def get_stats():
    try:
        total_tasks = await db.tasks.count_documents({})
        in_progress = await db.tasks.count_documents({"status": "In Progress"})
        completed = await db.tasks.count_documents({"status": "Completed"})
        pending = await db.tasks.count_documents({"status": "Pending Review"})
        
        return {
            "totalTasks": total_tasks,
            "inProgress": in_progress,
            "completed": completed,
            "pendingReview": pending
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/reports/weekly")
async def get_weekly_report():
    try:
        from datetime import timedelta
        week_ago = datetime.utcnow() - timedelta(days=7)
        
        tasks = await db.tasks.find({
            "createdAt": {"$gte": week_ago.isoformat()}
        }).to_list(1000)
        
        return {
            "period": "weekly",
            "startDate": week_ago.isoformat(),
            "endDate": datetime.utcnow().isoformat(),
            "totalTasks": len(tasks),
            "tasks": tasks
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/reports/monthly")
async def get_monthly_report():
    try:
        from datetime import timedelta
        month_ago = datetime.utcnow() - timedelta(days=30)
        
        tasks = await db.tasks.find({
            "createdAt": {"$gte": month_ago.isoformat()}
        }).to_list(1000)
        
        return {
            "period": "monthly",
            "startDate": month_ago.isoformat(),
            "endDate": datetime.utcnow().isoformat(),
            "totalTasks": len(tasks),
            "tasks": tasks
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============ BASIC ROUTES ============

@api_router.get("/")
async def root():
    return {"message": "GT Ops Manager API", "version": "1.0.0"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
