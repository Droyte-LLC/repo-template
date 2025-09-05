import requests

def get_health(base_url: str):
    r = requests.get(f"{base_url}/health")
    return r.json()
