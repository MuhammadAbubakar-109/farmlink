/**
 * Crop Yield Prediction Model (Maunds per Acre)
 * 
 * Features expected:
 *   - avgTemp (Celsius)
 *   - humidity (%)
 *   - rainfall (mm) over growing season
 *   - soilMoisture (m³/m³)
 *   - solarRadiation (MJ/m²/day) (optional)
 * 
 * Returns: predicted yield in maunds/acre
 */
function predictCropYield(features) {
    // Default baseline yield (maunds/acre) for wheat in Punjab
    const BASELINE_YIELD = 40; // maunds/acre
    
    // Extract features with defaults
    const {
        avgTemp = 25,
        humidity = 60,
        rainfall = 300,
        soilMoisture = 0.2,
        solarRadiation = 20
    } = features;
    
    // ---- Coefficient weights (adjust based on local research) ----
    // Positive factors increase yield, negative decrease
    
    // Temperature: optimal around 20-25°C, penalty for extreme heat/cold
    let tempEffect = 0;
    if (avgTemp >= 15 && avgTemp <= 30) {
        // within optimal range: small positive effect
        tempEffect = 2.0;
    } else if (avgTemp > 30) {
        // heat stress: penalty per degree above 30
        tempEffect = -0.5 * (avgTemp - 30);
    } else {
        // cold stress
        tempEffect = -0.3 * (15 - avgTemp);
    }
    
    // Humidity: optimal 50-70%
    let humidityEffect = 0;
    if (humidity >= 50 && humidity <= 70) {
        humidityEffect = 1.5;
    } else if (humidity > 70) {
        humidityEffect = -0.2 * (humidity - 70); // disease risk
    } else {
        humidityEffect = -0.3 * (50 - humidity); // dry stress
    }
    
    // Rainfall (mm per season): optimal 250-400mm
    let rainfallEffect = 0;
    if (rainfall >= 250 && rainfall <= 400) {
        rainfallEffect = 3.0;
    } else if (rainfall > 400) {
        rainfallEffect = -0.1 * (rainfall - 400); // waterlogging
    } else {
        rainfallEffect = -0.2 * (250 - rainfall); // drought
    }
    
    // Soil moisture (m³/m³): optimal 0.15-0.30
    let soilEffect = 0;
    if (soilMoisture >= 0.15 && soilMoisture <= 0.30) {
        soilEffect = 2.5;
    } else {
        soilEffect = -10 * Math.abs(soilMoisture - 0.225); // linear penalty
    }
    
    // Solar radiation (MJ/m²/day): more sun → better photosynthesis (up to a point)
    let solarEffect = 0;
    if (solarRadiation >= 15 && solarRadiation <= 25) {
        solarEffect = 2.0;
    } else if (solarRadiation > 25) {
        solarEffect = -0.1 * (solarRadiation - 25); // too much radiation stress
    } else {
        solarEffect = -0.2 * (15 - solarRadiation);
    }
    
    // Calculate total adjustment
    const totalAdjustment = tempEffect + humidityEffect + rainfallEffect + soilEffect + solarEffect;
    
    // Final prediction (ensure not negative)
    let predictedYield = BASELINE_YIELD + totalAdjustment;
    predictedYield = Math.max(predictedYield, 10); // minimum 10 maunds/acre
    
    return Math.round(predictedYield * 10) / 10; // one decimal
}

// Example usage with live data from dashboard:
const sampleFeatures = {
    avgTemp: 32,          // from weather API current.temperature_2m
    humidity: 45,          // from weather API current.relative_humidity_2m
    rainfall: 120,         // total from last 7 days (or season)
    soilMoisture: 0.18,    // from soil API
    solarRadiation: 22.5   // from NASA POWER avg
};

console.log('Predicted Yield:', predictCropYield(sampleFeatures), 'maunds/acre');


// After rendering weather, soil, and NASA data:
function updateYieldPrediction() {
    const weatherData = /* latest weather data */;
    const soilData = /* latest soil data */;
    const nasaData = /* latest nasa data */;
    
    // Compute features
    const avgTemp = weatherData.current.temperature_2m;
    const humidity = weatherData.current.relative_humidity_2m;
    const rainfall = nasaData?.properties?.parameter?.PRECTOTCORR 
        ? Object.values(nasaData.properties.parameter.PRECTOTCORR).reduce((a,b)=>a+b,0) 
        : 0;
    const soilMoisture = soilData.hourly.soil_moisture_0_to_7cm[0];
    const solarRadiation = nasaData?.properties?.parameter?.ALLSKY_SFC_SW_DWN 
        ? Object.values(nasaData.properties.parameter.ALLSKY_SFC_SW_DWN).reduce((a,b)=>a+b,0)/7 
        : 20;
    
    const yieldPred = predictCropYield({ avgTemp, humidity, rainfall, soilMoisture, solarRadiation });
    
    // Display in a new metric card or advisory box
    document.getElementById('yieldPrediction').textContent = `${yieldPred} maunds/acre`;
}Customizing the Model
You can change the BASELINE_YIELD and the coefficients inside the if/else blocks to match local crop varieties (wheat, rice, cotton). The current values are reasonable defaults for wheat in Punjab, Pakistan.

🧠 What the Model Does
Temperature: optimal range 15–30°C; penalty outside.

Humidity: optimal 50–70%; penalty for dry or very humid.

Rainfall: optimal 250–400 mm per season.

Soil Moisture: optimal 0.15–0.30 m³/m³.

Solar Radiation: optimal 15–25 MJ/m²/day.

The model is explainable and lightweight, perfect for a client-side agriculture dashboard. You can later replace it with a trained regression model by loading coefficients from a JSON file if you have real yield data.

Would you like me to embed this predictor directly into the dashboard HTML so it shows a new "Yield Forecast" card?

