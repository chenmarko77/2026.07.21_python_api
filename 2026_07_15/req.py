import json

import requests

# response = requests.get("https://jsonplaceholder.typicode.com/posts")
# data = response.json()
# print(data)


#################################   


# # URL для API-запиту
# url = "https://jsonplaceholder.typicode.com/posts"

# try:
#     # Виконання GET-запиту
#     response = requests.get(url)
    
#     # Перевірка статусу відповіді
#     if response.status_code == 200:
#         # Перетворення відповіді в JSON
#         posts = response.json()
        
#         # Виведення перших 5 записів
#         print("Перші 5 постів:")
#         for post in posts[:5]:
#             print(f"ID: {post['id']}, Title: {post['title']}")
#     else:
#         print(f"Помилка: {response.status_code}")
# except Exception as e:
#     print(f"Виникла помилка: {e}")

#################################



# name = input("Enter name: ").strip()
# if not name:
#     print("Name is required.")
#     raise SystemExit(1)

# url = "https://api.agify.io"
# params = {"name": name}

# try:
#     response = requests.get(url, params=params)
#     if response.status_code == 200:
#         data = response.json()
#         print(f"Name: {data.get('name')}")
#         print(f"Age: {data.get('age')}")
#         print(f"Count: {data.get('count')}")
#     else:
#         print(f"Помилка: {response.status_code}")
# except Exception as e:
#     print(f"Виникла помилка: {e}")

################################

# url = "https://jsonplaceholder.typicode.com/posts"
# try:
#     # Виконання GET-запиту
#     response = requests.post(url, data=json.dumps({"name": "marko", "email": "chenmarko77@gmail.com", "message": "Hello, i'm marko!"}), headers={"Content-Type": "application/json"})
    
#     # Перевірка статусу відповіді
#     if response.status_code == 201:
#         # Перетворення відповіді в JSON
#         posts = response.json()
#         print(posts)
#     else:
#         print(f"Помилка: {response.status_code}")
# except Exception as e:
#     print(f"Виникла помилка: {e}")

##################################

# URL для API-запиту
username = input("Enter GitHub username: ").strip()
if not username:
    print("Username is required.")
    raise SystemExit(1)

url = f"https://api.github.com/users/{username}"

try:
    response = requests.get(url)
    if response.status_code == 200:
        user = response.json()
        print("Інформація про користувача:")
        print(f"Login: {user.get('login')}")
        print(f"ID: {user.get('id')}")
        print(f"Node ID: {user.get('node_id')}")
        print(f"Avatar URL: {user.get('avatar_url')}")
        print(f"URL: {user.get('html_url')}")
    elif response.status_code == 404:
        print("Користувача не знайдено.")
    else:
        print(f"Помилка: {response.status_code}")
except Exception as e:
    print(f"Виникла помилка: {e}")
# ...existing code...