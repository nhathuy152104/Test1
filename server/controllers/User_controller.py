from server.models.User import User

def get_all_user_admin():
    return User.get_all_user()

def login_user(username: str, password: str):
    user = User.check_login(username, password)
    if not user:
        return None
    user_id, role = user
    return (user_id, role)

def signup_user(username: str, email: str, password: str,fullname: str, role: str):
    if not email.endswith("@gmail.com"):
        return {"success": False, "error": "Email phải là Gmail"}
    return User.signup(username, email, password, fullname, role)

def delete_user(user_id: int):
    return User.delete_user(user_id)
def update_user_profile_admi(username, password, email, fullname, id):
    return User.update_profile(username, password, email, fullname, id)
