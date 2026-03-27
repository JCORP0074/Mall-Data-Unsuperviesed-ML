from fastapi import FastAPI
import joblib
from pydantic import BaseModel
import numpy as np
from fastapi.middleware.cors import CORSMiddleware




app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"]
)

kmeans = joblib.load("kmeans_model.pkl")
scaler = joblib.load("scaler.pkl")


class CustomerInput(BaseModel):
    income: float
    spending_score: float


segment_names = {
    0: "Average Customers",
    1: "VIP Customers",
    2: "Impulsive Customers",
    3: "Potential Customers",
    4: "Budget Customers"
}

segment_desc = {
    0: "Average income and average spending customers with balanced purchasing behavior.",
    1: "High income and high spending customers. These are VIP or high-value customers.",
    2: "Low income but high spending customers. These may be impulsive or high-risk spenders.",
    3: "High income but low spending customers. These are potential customers with room for upselling.",
    4: "Low income and low spending customers. These are budget-conscious customers."
}

@app.get("/")
def home():
    return {"message" : "Mall Customer Segmentation API is Running"}


@app.post("/predict")
def predict_data(data: CustomerInput):
    income_k = data.income/1000
    user_input = np.array([[income_k, data.spending_score]])
    user_scaled = scaler.transform(user_input)
    cluster = int(kmeans.predict(user_scaled)[0])
    segment = segment_names[cluster]
    description = segment_desc[cluster]

    return{
        "cluster": cluster,
        "segment": segment,
        "description": description
    }
