from flask import Flask, render_template, request, jsonify
import pickle

app = Flask(__name__)

# Load trained model and vectorizer
model = pickle.load(open("model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

# Home Page
@app.route("/")
def home():
    return render_template("index.html")

# Prediction Route
@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        review = data["review"]

        # Convert review into numerical format
        review_vector = vectorizer.transform([review])

        # Predict sentiment
        prediction = model.predict(review_vector)[0]

        # Return result
        return jsonify({
            "result": str(prediction)
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        })

if __name__ == "__main__":
    app.run(debug=True)