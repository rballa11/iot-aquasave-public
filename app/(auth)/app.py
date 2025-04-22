# from flask import Flask, render_template_string, request
# import requests

# app = Flask(__name__)

# # Replace this with your ESP32's IP address
# ESP32_IP = "192.168.1.123"

# HTML = """
# <!doctype html>
# <title>Voltage Reader</title>
# <h1>Read Voltage from ESP32</h1>
# <form method="POST">
#     <button type="submit">Read Voltage</button>
# </form>
# {% if voltage %}
#     <p><strong>Voltage:</strong> {{ voltage }} V</p>
# {% endif %}
# """

# @app.route("/", methods=["GET", "POST"])
# def index():
#     voltage = None
#     if request.method == "POST":
#         try:
#             response = requests.get(f"http://{ESP32_IP}/read", timeout=2)
#             voltage = response.text.strip()
#         except Exception as e:
#             voltage = f"Error: {e}"
#     return render_template_string(HTML, voltage=voltage)

# if __name__ == "__main__":
#     app.run(debug=True)
