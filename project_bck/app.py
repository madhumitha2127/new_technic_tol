from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
app.config.from_pyfile('config.py')
CORS(app)

# Enable CORS for all routes
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# In-memory storage (replace with database in production)
users = []
posts = [
    {
        "id": 1,
        "title": "Welcome to the API",
        "content": "This is your first post from the backend!",
        "author": "System",
        "created_at": datetime.now().isoformat()
    }
]

@app.route('/')
def home():
    return jsonify({
        "message": "🚀 Flask Backend is running!",
        "status": "success",
        "timestamp": datetime.now().isoformat(),
        "endpoints": {
            "health": "/api/health",
            "users": "/api/users",
            "posts": "/api/posts"
        }
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy", 
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0"
    })

# User routes
@app.route('/api/users', methods=['GET'])
def get_users():
    return jsonify({
        "users": users,
        "count": len(users)
    })

@app.route('/api/users', methods=['POST'])
def create_user():
    try:
        data = request.json
        
        if not data or not data.get('name') or not data.get('email'):
            return jsonify({"error": "Name and email are required"}), 400
        
        # Check if email already exists
        if any(user['email'] == data['email'] for user in users):
            return jsonify({"error": "Email already exists"}), 400
        
        new_user = {
            "id": len(users) + 1,
            "name": data['name'],
            "email": data['email'],
            "created_at": datetime.now().isoformat()
        }
        
        users.append(new_user)
        return jsonify({
            "message": "User created successfully", 
            "user": new_user
        }), 201
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = next((u for u in users if u['id'] == user_id), None)
    if user:
        return jsonify(user)
    return jsonify({"error": "User not found"}), 404

@app.route('/api/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    global users
    user = next((u for u in users if u['id'] == user_id), None)
    if user:
        users = [u for u in users if u['id'] != user_id]
        return jsonify({"message": "User deleted successfully"})
    return jsonify({"error": "User not found"}), 404

# Post routes
@app.route('/api/posts', methods=['GET'])
def get_posts():
    return jsonify({
        "posts": posts,
        "count": len(posts)
    })

@app.route('/api/posts', methods=['POST'])
def create_post():
    try:
        data = request.json
        
        if not data or not data.get('title') or not data.get('content'):
            return jsonify({"error": "Title and content are required"}), 400
        
        new_post = {
            "id": len(posts) + 1,
            "title": data['title'],
            "content": data['content'],
            "author": data.get('author', 'Anonymous'),
            "created_at": datetime.now().isoformat(),
            "likes": 0
        }
        
        posts.append(new_post)
        return jsonify({
            "message": "Post created successfully", 
            "post": new_post
        }), 201
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/posts/<int:post_id>', methods=['GET'])
def get_post(post_id):
    post = next((p for p in posts if p['id'] == post_id), None)
    if post:
        return jsonify(post)
    return jsonify({"error": "Post not found"}), 404

@app.route('/api/posts/<int:post_id>/like', methods=['POST'])
def like_post(post_id):
    post = next((p for p in posts if p['id'] == post_id), None)
    if post:
        post['likes'] += 1
        return jsonify({
            "message": "Post liked successfully",
            "likes": post['likes']
        })
    return jsonify({"error": "Post not found"}), 404

@app.route('/api/posts/<int:post_id>', methods=['DELETE'])
def delete_post(post_id):
    global posts
    post = next((p for p in posts if p['id'] == post_id), None)
    if post:
        posts = [p for p in posts if p['id'] != post_id]
        return jsonify({"message": "Post deleted successfully"})
    return jsonify({"error": "Post not found"}), 404

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)