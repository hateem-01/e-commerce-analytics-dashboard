from fastapi import FastAPI

app = FastAPI()

@app.get("/api/metrics")
async def get_metrics():
    return {"sales": 1200, "revenue": 50000, "customers": 230}

@app.get("/api/products")
async def get_products():
    return {"products": [{"id": 1, "name": "Product A"}, {"id": 2, "name": "Product B"}]}

@app.get("/api/search")
async def search_products(query: str):
    products = ["Product A", "Product B"]
    results = [product for product in products if query.lower() in product.lower()]
    return {"results": results}