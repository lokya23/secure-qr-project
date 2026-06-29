from flask import Flask, render_template, request, jsonify
from pyzbar.pyzbar import decode
from PIL import Image
import os

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER


# Simple malicious detection logic
def check_url(url):
    suspicious_words = ["phishing", "malware", "fake", "attack", "hack"]

    for word in suspicious_words:
        if word in url.lower():
            return "malicious"

    return "safe"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/scan", methods=["POST"])
def scan():

    if "qrimage" not in request.files:
        return jsonify({"status": "error"})

    file = request.files["qrimage"]

    path = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
    file.save(path)

    try:
        img = Image.open(path)
        decoded = decode(img)

        if not decoded:
            return jsonify({"status": "error"})

        data = decoded[0].data.decode("utf-8")

        if data.startswith("http"):

            result = check_url(data)

            return jsonify({
                "status": result,
                "url": data
            })

        else:
            return jsonify({
                "status": "text",
                "data": data
            })

    except:
        return jsonify({"status": "error"})


if __name__ == "__main__":
    app.run(debug=True)