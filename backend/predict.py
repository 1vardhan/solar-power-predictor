import warnings
warnings.filterwarnings("ignore")

import sys
import pickle
import numpy as np

# ✅ Load ONCE (not every time)
model = pickle.load(open("solar_model.pkl", "rb"))

irradiation = float(sys.argv[1])
temp = float(sys.argv[2])
module_temp = float(sys.argv[3])
hour = int(sys.argv[4])

features = np.array([[irradiation, temp, module_temp, hour]])

prediction = model.predict(features)

print(prediction[0])